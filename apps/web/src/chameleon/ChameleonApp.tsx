import { useState } from "react";
import { CaptureSession } from "./CaptureSession";
import { CloneViewer } from "./CloneViewer";
import type { ChameleonClone, ChameleonPhase } from "./types";

export function ChameleonApp() {
  const [phase, setPhase] = useState<ChameleonPhase>("setup");
  const [clone, setClone] = useState<ChameleonClone | null>(null);

  if (phase === "clone" && clone) {
    return (
      <CloneViewer
        clone={clone}
        onRecapture={() => {
          setClone(null);
          setPhase("capture");
        }}
      />
    );
  }

  if (phase === "capture") {
    return (
      <CaptureSession
        onAccept={(next) => {
          setClone(next);
          setPhase("clone");
        }}
        onCancel={() => setPhase("setup")}
      />
    );
  }

  return (
    <div className="chameleon-setup">
      <a href="#/" className="chameleon-back">
        ← SecretLayer
      </a>
      <div className="chameleon-setup__hero">
        <p className="chameleon-setup__eyebrow">Local tool · 100% on your machine</p>
        <h1>Chameleon</h1>
        <p className="chameleon-setup__lead">
          Clone any public site&apos;s look, then run a barcode scanner and print demo receipts — no Stripe,
          no cloud, no payment processing.
        </p>
        <button
          type="button"
          className="chameleon-btn chameleon-btn--primary chameleon-setup__cta"
          onClick={() => setPhase("capture")}
        >
          Start site capture
        </button>
      </div>

      <div className="chameleon-setup__grid">
        <article>
          <h3>1 · Capture</h3>
          <p>Open a URL, scroll top to bottom, auto-record or snap frames.</p>
        </article>
        <article>
          <h3>2 · Clone</h3>
          <p>Accept exits the live page. Your stitched snapshot becomes the clone background.</p>
        </article>
        <article>
          <h3>3 · Scan &amp; receipt</h3>
          <p>Camera scans barcodes into a list. Print a paper receipt for demos.</p>
        </article>
      </div>
    </div>
  );
}
