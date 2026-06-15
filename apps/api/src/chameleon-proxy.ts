import type { Request, Response } from "express";

const FETCH_TIMEOUT_MS = 15_000;
const MAX_HTML_BYTES = 2 * 1024 * 1024;
const MAX_ASSET_BYTES = 5 * 1024 * 1024;

const BLOCKED_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "::1",
  "metadata.google.internal",
]);

function isPrivateIpv4(host: string): boolean {
  const parts = host.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return false;
  const [a, b] = parts;
  if (a === 10) return true;
  if (a === 127) return true;
  if (a === 0) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  return false;
}

export function parseTargetUrl(raw: unknown): URL | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  let value = raw.trim();
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;

  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase();
    if (BLOCKED_HOSTS.has(host)) return null;
    if (host.endsWith(".local") || host.endsWith(".internal")) return null;
    if (isPrivateIpv4(host)) return null;
    if (host.includes(":")) return null;
    return url;
  } catch {
    return null;
  }
}

function assetProxyUrl(req: Request, absoluteUrl: string): string {
  const base = `${req.protocol}://${req.get("host") ?? "localhost"}`;
  const prefix = req.baseUrl.startsWith("/api") ? "/api" : "";
  return `${base}${prefix}/chameleon/asset?url=${encodeURIComponent(absoluteUrl)}`;
}

function resolveUrl(base: URL, href: string): string | null {
  try {
    return new URL(href, base).toString();
  } catch {
    return null;
  }
}

function rewriteHtml(html: string, pageUrl: URL, req: Request): string {
  const origin = pageUrl.origin;
  const baseHref = `${origin}/`;

  let out = html.replace(/<meta[^>]+http-equiv=["']content-security-policy["'][^>]*>/gi, "");
  out = out.replace(/<base[^>]*>/gi, "");

  const baseTag = `<base href="${baseHref}">`;
  const inject = `<head>${baseTag}<style>
    html, body { margin: 0 !important; }
    a { pointer-events: none; }
  </style>`;

  if (/<head[^>]*>/i.test(out)) {
    out = out.replace(/<head[^>]*>/i, inject);
  } else {
    out = `<!doctype html><html><head>${baseTag}</head><body>${out}</body></html>`;
  }

  const rewriteAttr = (tag: string, attr: string) => {
    const re = new RegExp(`(<${tag}[^>]*\\s${attr}=["'])([^"']+)(["'])`, "gi");
    out = out.replace(re, (_m, pre: string, href: string, post: string) => {
      if (href.startsWith("data:") || href.startsWith("#") || href.startsWith("javascript:")) {
        return `${pre}${href}${post}`;
      }
      const abs = resolveUrl(pageUrl, href);
      if (!abs || !abs.startsWith("http")) return `${pre}${href}${post}`;
      return `${pre}${assetProxyUrl(req, abs)}${post}`;
    });
  };

  rewriteAttr("link", "href");
  rewriteAttr("script", "src");
  rewriteAttr("img", "src");
  rewriteAttr("source", "src");

  out = out.replace(/url\(\s*['"]?([^'")]+)['"]?\s*\)/gi, (match, rawUrl: string) => {
    if (rawUrl.startsWith("data:")) return match;
    const abs = resolveUrl(pageUrl, rawUrl.trim());
    if (!abs || !abs.startsWith("http")) return match;
    return `url("${assetProxyUrl(req, abs)}")`;
  });

  return out;
}

async function fetchWithLimit(url: string, maxBytes: number): Promise<globalThis.Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "SecretLayer-Chameleon/0.2 (local clone tool)",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      redirect: "follow",
    });
  } finally {
    clearTimeout(timer);
  }
}

async function readLimited(response: globalThis.Response, maxBytes: number): Promise<Buffer> {
  if (!response.body) {
    const buf = Buffer.from(await response.arrayBuffer());
    if (buf.length > maxBytes) throw new Error("Response too large.");
    return buf;
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) throw new Error("Response too large.");
    chunks.push(value);
  }

  return Buffer.concat(chunks);
}

export async function handleChameleonFrame(req: Request, res: Response): Promise<void> {
  const target = parseTargetUrl(req.query.url);
  if (!target) {
    res.status(400).send("Invalid or blocked URL.");
    return;
  }

  try {
    const upstream = await fetchWithLimit(target.toString(), MAX_HTML_BYTES);
    if (!upstream.ok) {
      res.status(502).send(`Upstream returned ${upstream.status}.`);
      return;
    }

    const contentType = upstream.headers.get("content-type") ?? "text/html";
    if (!contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
      res.status(415).send("Target is not an HTML page.");
      return;
    }

    const raw = await readLimited(upstream, MAX_HTML_BYTES);
    const html = rewriteHtml(raw.toString("utf8"), target, req);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.send(html);
  } catch (err) {
    res.status(502).send(`Fetch failed: ${String(err)}`);
  }
}

export async function handleChameleonAsset(req: Request, res: Response): Promise<void> {
  const target = parseTargetUrl(req.query.url);
  if (!target) {
    res.status(400).send("Invalid or blocked URL.");
    return;
  }

  try {
    const upstream = await fetchWithLimit(target.toString(), MAX_ASSET_BYTES);
    if (!upstream.ok) {
      res.status(502).send(`Asset upstream ${upstream.status}.`);
      return;
    }

    const contentType = upstream.headers.get("content-type") ?? "application/octet-stream";
    if (contentType.includes("text/html")) {
      res.status(415).send("Refusing to proxy HTML assets.");
      return;
    }

    const raw = await readLimited(upstream, MAX_ASSET_BYTES);
    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(raw);
  } catch (err) {
    res.status(502).send(`Asset fetch failed: ${String(err)}`);
  }
}
