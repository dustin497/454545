import { useRef } from "react";
import type { ReceiptData } from "./types";
import { formatMoney } from "./utils";

interface ReceiptPanelProps {
  receipt: ReceiptData | null;
  onPrint: () => void;
  onClose: () => void;
}

export function ReceiptPanel({ receipt, onPrint, onClose }: ReceiptPanelProps) {
  const printRef = useRef<HTMLDivElement>(null);

  if (!receipt) return null;

  return (
    <div className="chameleon-receipt-overlay" role="dialog" aria-label="Receipt">
      <div className="chameleon-receipt">
        <header className="chameleon-receipt__head">
          <h3>Receipt ready</h3>
          <button type="button" className="chameleon-btn chameleon-btn--ghost" onClick={onClose}>
            Close
          </button>
        </header>

        <div ref={printRef} className="chameleon-receipt__paper" id="chameleon-receipt-print">
          <p className="chameleon-receipt__store">{receipt.storeName}</p>
          <p className="chameleon-receipt__meta">
            {receipt.receiptId} · {receipt.printedAt}
          </p>
          <hr />
          <ul className="chameleon-receipt__lines">
            {receipt.items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.name} ×{item.qty}
                </span>
                <span>{formatMoney(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <hr />
          <div className="chameleon-receipt__totals">
            <div>
              <span>Subtotal</span>
              <span>{formatMoney(receipt.subtotal)}</span>
            </div>
            <div>
              <span>Tax (8%)</span>
              <span>{formatMoney(receipt.tax)}</span>
            </div>
            <div className="chameleon-receipt__grand">
              <span>Total</span>
              <span>{formatMoney(receipt.total)}</span>
            </div>
          </div>
          <p className="chameleon-receipt__footer">DEMO RECEIPT — NO PAYMENT PROCESSED</p>
        </div>

        <div className="chameleon-receipt__actions">
          <button type="button" className="chameleon-btn chameleon-btn--primary" onClick={onPrint}>
            Print receipt
          </button>
        </div>
      </div>
    </div>
  );
}
