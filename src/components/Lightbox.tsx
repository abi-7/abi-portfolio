import { useEffect, useRef } from "react";
import { pauseOtherVideos } from "../lib/video";

type Props = {
  src: string;
  label: string;
  onClose: () => void;
};

/** Fullscreen overlay that plays a single video with native controls. */
export function Lightbox({ src, label, onClose }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const v = videoRef.current;
    if (v) {
      pauseOtherVideos(v);
      void v.play().catch(() => {});
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
    >
      <button type="button" className="lightbox-close" aria-label="Close video" onClick={onClose}>
        ×
      </button>
      <video
        ref={videoRef}
        src={src}
        controls
        playsInline
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}
