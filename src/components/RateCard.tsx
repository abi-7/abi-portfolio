import { motion } from "framer-motion";
import { pop } from "../lib/motion";
import { scrollToId } from "../lib/video";

export type Rate = {
  title: string;
  description: string;
  usage: string;
  photos: { src: string; alt: string }[];
};

// Browser-style window control dots (minimize / close).
const dotStyle = {
  width: 26,
  height: 26,
  borderRadius: "50%",
  background: "var(--blue)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  fontSize: 17,
  lineHeight: 1,
  fontWeight: 700,
} as const;

/** A map-style "place card" for a service/rate. Every button scrolls to Contact. */
export function RateCard({ title, description, usage, photos }: Rate) {
  const toContact = () => scrollToId("contact");

  return (
    <motion.div
      className="card ui"
      style={{ padding: 24, minHeight: 470, display: "flex", flexDirection: "column" }}
      variants={pop(0.85, 60)}
    >
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <span aria-hidden="true" style={dotStyle}>&minus;</span>
        <span aria-hidden="true" style={dotStyle}>&times;</span>
      </div>

      <h3 style={{ margin: "12px 0 8px", fontSize: 20 }}>{title}</h3>
      <p style={{ margin: "0 0 14px", fontSize: 16, lineHeight: 1.45 }}>{description}</p>
      <div style={{ color: "var(--blue)", fontWeight: 600, fontSize: 14, marginBottom: 16 }}>{usage}</div>

      <div className="rate-actions">
        <div className="rate-actions-row">
          <button type="button" onClick={toContact} className="pill rate-btn">
            Directions
          </button>
          <button type="button" onClick={toContact} className="rate-btn rate-btn-light">
            Call
          </button>
          <button type="button" onClick={toContact} className="rate-btn rate-btn-light">
            Saved
          </button>
          <button type="button" onClick={toContact} className="rate-btn rate-btn-light">
            Share
          </button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
        {photos.map((p) => (
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            loading="lazy"
            style={{ flex: 1, height: 200, minWidth: 0, borderRadius: 10, objectFit: "cover", display: "block" }}
          />
        ))}
      </div>
    </motion.div>
  );
}
