import type { ReceiptData, ScannedItem } from "./types";

export function uid(): string {
  return crypto.randomUUID();
}

export function formatMoney(n: number): string {
  return `$${n.toFixed(2)}`;
}

export function calcReceipt(items: ScannedItem[], storeName: string): ReceiptData {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;
  const shortId = uid().slice(0, 8).toUpperCase();

  return {
    storeName,
    items,
    subtotal,
    tax,
    total,
    receiptId: `RCP-${shortId}`,
    printedAt: new Date().toLocaleString(),
  };
}

export function stitchCanvases(canvases: HTMLCanvasElement[]): string {
  if (canvases.length === 0) return "";
  const width = Math.max(...canvases.map((c) => c.width));
  const height = canvases.reduce((sum, c) => sum + c.height, 0);
  const merged = document.createElement("canvas");
  merged.width = width;
  merged.height = height;
  const ctx = merged.getContext("2d");
  if (!ctx) return canvases[0].toDataURL("image/png");

  let y = 0;
  for (const canvas of canvases) {
    ctx.drawImage(canvas, 0, y);
    y += canvas.height;
  }
  return merged.toDataURL("image/png");
}

export function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/** Demo product lookup when barcode is unknown */
export function guessProduct(barcode: string): { name: string; price: number } {
  const catalog: Record<string, { name: string; price: number }> = {
    "012345678905": { name: "Organic Milk 1L", price: 4.29 },
    "036000291452": { name: "Peanut Butter 16oz", price: 3.99 },
    "085000000123": { name: "Sparkling Water 12pk", price: 5.49 },
  };
  return catalog[barcode] ?? { name: `Item ${barcode.slice(-6)}`, price: 2.99 };
}
