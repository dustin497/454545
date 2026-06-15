import { useCallback, useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader, type IScannerControls } from "@zxing/browser";

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  onClose: () => void;
}

export function BarcodeScanner({ onScan, onClose }: BarcodeScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState("");
  const [manual, setManual] = useState("");
  const controlsRef = useRef<IScannerControls | null>(null);

  const stopCamera = useCallback(() => {
    controlsRef.current?.stop();
    controlsRef.current = null;
    const stream = videoRef.current?.srcObject as MediaStream | null;
    stream?.getTracks().forEach((t) => t.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  useEffect(() => {
    const reader = new BrowserMultiFormatReader();
    let cancelled = false;

    (async () => {
      try {
        const devices = await BrowserMultiFormatReader.listVideoInputDevices();
        const back = devices.find((d) => /back|rear|environment/i.test(d.label));
        const deviceId = back?.deviceId ?? devices[0]?.deviceId;
        if (!deviceId) {
          setError("No camera found. Use manual entry below.");
          return;
        }

        const controls = await reader.decodeFromVideoDevice(deviceId, videoRef.current!, (result) => {
          if (cancelled) return;
          if (result) {
            const text = result.getText();
            stopCamera();
            onScan(text);
          }
        });
        controlsRef.current = controls;
      } catch (err) {
        if (!cancelled) setError(`Camera error: ${String(err)}`);
      }
    })();

    return () => {
      cancelled = true;
      stopCamera();
    };
  }, [onScan, stopCamera]);

  return (
    <div className="chameleon-scanner" role="dialog" aria-label="Barcode scanner">
      <div className="chameleon-scanner__panel">
        <header className="chameleon-scanner__head">
          <h3>Scan barcode</h3>
          <button type="button" className="chameleon-btn chameleon-btn--ghost" onClick={onClose}>
            Close
          </button>
        </header>

        {error ? <p className="chameleon-scanner__error">{error}</p> : null}

        <video ref={videoRef} className="chameleon-scanner__video" muted playsInline />

        <form
          className="chameleon-scanner__manual"
          onSubmit={(e) => {
            e.preventDefault();
            const code = manual.trim();
            if (code) onScan(code);
          }}
        >
          <input
            className="chameleon-input"
            placeholder="Or type barcode manually"
            value={manual}
            onChange={(e) => setManual(e.target.value)}
          />
          <button type="submit" className="chameleon-btn chameleon-btn--primary">
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
