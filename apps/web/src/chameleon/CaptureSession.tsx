import { useCallback, useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";
import { normalizeUrl, stitchCanvases } from "./utils";
import type { ChameleonClone } from "./types";

interface CaptureSessionProps {
  initialUrl?: string;
  onAccept: (clone: ChameleonClone) => void;
  onCancel: () => void;
}

export function CaptureSession({ initialUrl = "", onAccept, onCancel }: CaptureSessionProps) {
  const [url, setUrl] = useState(initialUrl);
  const [activeUrl, setActiveUrl] = useState("");
  const [status, setStatus] = useState("Enter a URL, then start capture.");
  const [capturing, setCapturing] = useState(false);
  const [frameCount, setFrameCount] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const framesRef = useRef<HTMLCanvasElement[]>([]);

  const frameSrc = activeUrl
    ? `/api/chameleon/frame?url=${encodeURIComponent(activeUrl)}`
    : "";

  const snapViewport = useCallback(async (): Promise<HTMLCanvasElement | null> => {
    const iframe = iframeRef.current;
    if (!iframe?.contentDocument?.body) return null;
    const canvas = await html2canvas(iframe.contentDocument.body, {
      useCORS: true,
      allowTaint: true,
      logging: false,
      scale: window.devicePixelRatio || 1,
      windowWidth: iframe.contentWindow?.innerWidth,
      windowHeight: iframe.contentWindow?.innerHeight,
      scrollX: iframe.contentWindow?.scrollX ?? 0,
      scrollY: iframe.contentWindow?.scrollY ?? 0,
      width: iframe.contentWindow?.innerWidth,
      height: iframe.contentWindow?.innerHeight,
    });
    return canvas;
  }, []);

  const startCapture = () => {
    const normalized = normalizeUrl(url);
    if (!normalized) {
      setStatus("Enter a valid http(s) URL.");
      return;
    }
    framesRef.current = [];
    setFrameCount(0);
    setActiveUrl(normalized);
    setStatus("Loading site through local proxy…");
  };

  const captureOneFrame = async () => {
    setCapturing(true);
    try {
      const canvas = await snapViewport();
      if (!canvas) {
        setStatus("Could not capture — wait for the page to finish loading.");
        return;
      }
      framesRef.current.push(canvas);
      setFrameCount(framesRef.current.length);
      setStatus(`Captured frame ${framesRef.current.length}. Scroll and capture again, or auto-scroll.`);
    } catch (err) {
      setStatus(`Capture error: ${String(err)}`);
    } finally {
      setCapturing(false);
    }
  };

  const autoScrollCapture = async () => {
    const iframe = iframeRef.current;
    const win = iframe?.contentWindow;
    const doc = iframe?.contentDocument;
    if (!win || !doc?.body) {
      setStatus("Page not ready for auto-scroll.");
      return;
    }

    setCapturing(true);
    framesRef.current = [];
    setFrameCount(0);
    setStatus("Auto-scrolling and recording…");

    try {
      win.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 400));

      const viewport = win.innerHeight;
      const totalHeight = Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight);
      let y = 0;

      while (y < totalHeight) {
        win.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 350));
        const canvas = await snapViewport();
        if (canvas) framesRef.current.push(canvas);
        setFrameCount(framesRef.current.length);
        y += viewport;
      }

      setStatus(`Auto-capture done — ${framesRef.current.length} frames. Hit Accept clone.`);
    } catch (err) {
      setStatus(`Auto-scroll failed: ${String(err)}`);
    } finally {
      setCapturing(false);
    }
  };

  const acceptClone = () => {
    if (framesRef.current.length === 0) {
      setStatus("Capture at least one frame before accepting.");
      return;
    }
    const snapshotDataUrl = stitchCanvases(framesRef.current);
    const title =
      iframeRef.current?.contentDocument?.title?.trim() ||
      new URL(activeUrl).hostname;

    onAccept({
      sourceUrl: activeUrl,
      title,
      capturedAt: new Date().toISOString(),
      snapshotDataUrl,
      frameCount: framesRef.current.length,
    });
  };

  useEffect(() => {
    if (!activeUrl) return;
    const iframe = iframeRef.current;
    if (!iframe) return;

    const onLoad = () => setStatus("Page loaded — scroll top to bottom, then capture or auto-scroll.");
    iframe.addEventListener("load", onLoad);
    return () => iframe.removeEventListener("load", onLoad);
  }, [activeUrl]);

  return (
    <div className="chameleon-capture">
      <header className="chameleon-capture__bar">
        <div className="chameleon-capture__brand">
          <span className="chameleon-capture__dot" />
          Chameleon Capture
        </div>
        <div className="chameleon-capture__url-row">
          <input
            type="url"
            className="chameleon-input"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={Boolean(activeUrl) && capturing}
          />
          {!activeUrl ? (
            <button type="button" className="chameleon-btn chameleon-btn--primary" onClick={startCapture}>
              Open site
            </button>
          ) : (
            <button
              type="button"
              className="chameleon-btn"
              onClick={() => {
                setActiveUrl("");
                framesRef.current = [];
                setFrameCount(0);
                setStatus("Enter a URL, then start capture.");
              }}
            >
              Change URL
            </button>
          )}
        </div>
      </header>

      <p className="chameleon-status">{status}</p>

      {activeUrl ? (
        <div className="chameleon-capture__stage">
          <iframe
            ref={iframeRef}
            title="Site capture target"
            className="chameleon-capture__iframe"
            src={frameSrc}
            sandbox="allow-scripts allow-same-origin"
          />
          <div className="chameleon-capture__hud">
            <span>{frameCount} frame{frameCount === 1 ? "" : "s"}</span>
            <button
              type="button"
              className="chameleon-btn"
              onClick={captureOneFrame}
              disabled={capturing}
            >
              Snap frame
            </button>
            <button
              type="button"
              className="chameleon-btn chameleon-btn--accent"
              onClick={autoScrollCapture}
              disabled={capturing}
            >
              Auto scroll + record
            </button>
            <button
              type="button"
              className="chameleon-btn chameleon-btn--primary"
              onClick={acceptClone}
              disabled={capturing || frameCount === 0}
            >
              Accept clone
            </button>
            <button type="button" className="chameleon-btn chameleon-btn--ghost" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="chameleon-capture__empty">
          <h2>Record a site clone</h2>
          <ol>
            <li>Paste any public website URL.</li>
            <li>Scroll from top to bottom inside the preview.</li>
            <li>Use <strong>Auto scroll + record</strong> or manual <strong>Snap frame</strong>.</li>
            <li>Hit <strong>Accept clone</strong> — the live site closes; your clone opens with scan + receipt tools.</li>
          </ol>
          <p className="chameleon-muted">
            Visual clone only — links and checkout flows are disabled. For demos and local receipt practice.
          </p>
        </div>
      )}
    </div>
  );
}
