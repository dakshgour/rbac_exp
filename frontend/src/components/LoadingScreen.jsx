import React from "react";

export default function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="scan-line" aria-hidden="true" />
      <p>Verifying clearance…</p>
    </div>
  );
}
