import React from "react";

const ROLE_META = {
  admin: { label: "Level 3 · Admin", code: "ADM", stripe: "var(--clear-admin)" },
  editor: { label: "Level 2 · Editor", code: "EDT", stripe: "var(--clear-editor)" },
  viewer: { label: "Level 1 · Viewer", code: "VWR", stripe: "var(--clear-viewer)" },
};

// The page's signature element: an access-badge card that visualizes
// clearance level, echoing the JWT payload's "role" claim.
export default function ClearanceBadge({ role, name, username, compact = false }) {
  const meta = ROLE_META[role] || { label: role, code: "???", stripe: "var(--text-dim)" };

  return (
    <div className={`badge ${compact ? "badge--compact" : ""}`} style={{ "--stripe": meta.stripe }}>
      <div className="badge__stripe" />
      <div className="badge__body">
        <div className="badge__row">
          <span className="badge__code">{meta.code}</span>
          <span className="badge__pulse" aria-hidden="true" />
        </div>
        {!compact && (
          <>
            <p className="badge__name">{name}</p>
            <p className="badge__username">@{username}</p>
          </>
        )}
        <p className="badge__label">{meta.label}</p>
      </div>
    </div>
  );
}
