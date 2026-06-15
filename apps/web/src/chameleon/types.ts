export type ChameleonPhase = "setup" | "capture" | "clone";

export interface ScannedItem {
  id: string;
  barcode: string;
  name: string;
  price: number;
  qty: number;
}

export interface ChameleonClone {
  sourceUrl: string;
  title: string;
  capturedAt: string;
  /** Stitched full-page screenshot as data URL */
  snapshotDataUrl: string;
  frameCount: number;
}

export interface ReceiptData {
  storeName: string;
  items: ScannedItem[];
  subtotal: number;
  tax: number;
  total: number;
  receiptId: string;
  printedAt: string;
}
