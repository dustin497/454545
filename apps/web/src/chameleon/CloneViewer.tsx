import { useState } from "react";
import type { ChameleonClone, ReceiptData, ScannedItem } from "./types";
import { calcReceipt, formatMoney, guessProduct, uid } from "./utils";
import { BarcodeScanner } from "./BarcodeScanner";
import { ReceiptPanel } from "./ReceiptPanel";

interface CloneViewerProps {
  clone: ChameleonClone;
  onRecapture: () => void;
}

export function CloneViewer({ clone, onRecapture }: CloneViewerProps) {
  const [items, setItems] = useState<ScannedItem[]>([]);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

  const addBarcode = (barcode: string) => {
    setScannerOpen(false);
    const product = guessProduct(barcode);
    setItems((prev) => {
      const existing = prev.find((i) => i.barcode === barcode);
      if (existing) {
        return prev.map((i) =>
          i.barcode === barcode ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [
        ...prev,
        {
          id: uid(),
          barcode,
          name: product.name,
          price: product.price,
          qty: 1,
        },
      ];
    });
  };

  const updateQty = (id: string, qty: number) => {
    if (qty < 1) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const buildReceipt = () => {
    if (items.length === 0) return;
    setReceipt(calcReceipt(items, clone.title));
  };

  const printReceipt = () => {
    window.print();
  };

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="chameleon-clone">
      <div
        className="chameleon-clone__backdrop"
        style={{ backgroundImage: `url(${clone.snapshotDataUrl})` }}
        aria-hidden
      />

      <aside className="chameleon-clone__dock">
        <header className="chameleon-clone__dock-head">
          <div>
            <p className="chameleon-clone__eyebrow">Clone active</p>
            <h2>{clone.title}</h2>
            <p className="chameleon-muted">{clone.sourceUrl}</p>
          </div>
          <button type="button" className="chameleon-btn chameleon-btn--ghost" onClick={onRecapture}>
            New capture
          </button>
        </header>

        <section className="chameleon-clone__section">
          <div className="chameleon-clone__section-head">
            <h3>Scan list</h3>
            <button
              type="button"
              className="chameleon-btn chameleon-btn--accent"
              onClick={() => setScannerOpen(true)}
            >
              Open camera
            </button>
          </div>

          {items.length === 0 ? (
            <p className="chameleon-muted">Scan barcodes to build a purchase list.</p>
          ) : (
            <ul className="chameleon-cart">
              {items.map((item) => (
                <li key={item.id} className="chameleon-cart__row">
                  <div>
                    <strong>{item.name}</strong>
                    <span className="chameleon-muted">{item.barcode}</span>
                  </div>
                  <div className="chameleon-cart__qty">
                    <button type="button" onClick={() => updateQty(item.id, item.qty - 1)}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => updateQty(item.id, item.qty + 1)}>
                      +
                    </button>
                  </div>
                  <span>{formatMoney(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="chameleon-clone__totals">
            <span>Subtotal</span>
            <strong>{formatMoney(subtotal)}</strong>
          </div>

          <button
            type="button"
            className="chameleon-btn chameleon-btn--primary chameleon-clone__print"
            disabled={items.length === 0}
            onClick={buildReceipt}
          >
            Print receipt
          </button>
        </section>
      </aside>

      {scannerOpen ? (
        <BarcodeScanner onScan={addBarcode} onClose={() => setScannerOpen(false)} />
      ) : null}

      {receipt ? (
        <ReceiptPanel
          receipt={receipt}
          onPrint={printReceipt}
          onClose={() => setReceipt(null)}
        />
      ) : null}
    </div>
  );
}
