import { useState } from "react";

/**
 * Renders an image if it loads successfully; otherwise shows a tasteful
 * placeholder instead of a broken-image icon. Drop real files into
 * /public/images/... using the same path referenced in src/data/projects.js
 * and they will replace the placeholder automatically.
 */
export default function SafeImage({ src, alt, className = "", label = "IMAGE COMING SOON" }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-void-panel border border-white/10 ${className}`}
      >
        <span className="font-mono-label text-[11px] text-ink-faint">{label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
