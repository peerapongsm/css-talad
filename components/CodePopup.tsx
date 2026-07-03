"use client";

import { getSceneElement } from "@/lib/sceneData";

interface CodePopupProps {
  elementId: string;
  onClose: () => void;
}

export default function CodePopup({ elementId, onClose }: CodePopupProps) {
  const info = getSceneElement(elementId);
  if (!info) return null;

  return (
    <div
      className="code-popup-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="code-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="code-popup-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="code-popup-title">{info.label}</h3>
        <p className="code-popup-id">#{info.id}</p>
        <pre>
          <code>{info.snippet}</code>
        </pre>
        <button type="button" className="btn btn-outline" onClick={onClose}>
          ปิด
        </button>
      </div>
    </div>
  );
}
