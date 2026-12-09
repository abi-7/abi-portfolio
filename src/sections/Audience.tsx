import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { img } from "../lib/media";
import { spring, viewportOnce } from "../lib/motion";
import { UpArrowIcon } from "../components/Icons";
import { scrollToTop } from "../lib/video";

// Positioned inside a 420×420 coordinate space. The folder front panel sits at
// top: 150, so each photo's bottom (top + 165 height) dips below it and stays
// tucked behind — the photos only peek out of the top.
const folderPhotos = [
  { src: img.audienceDesk, alt: "Coffee next to a laptop", left: 18, top: 50, rotate: -14, delay: 0.35 },
  { src: img.audienceSetup, alt: "Desk setup with monitor and laptop", left: 128, top: 34, rotate: -4, delay: 0.5 },
  { src: img.audienceCoffee, alt: "Latte next to a backlit keyboard", left: 238, top: 50, rotate: 12, delay: 0.65 },
];

const PHOTO_W = 165;
const PHOTO_H = 140;

const topRow = (
  <div
    style={{ display: "flex", justifyContent: "space-between", color: "var(--blue)", fontSize: 20, letterSpacing: 2 }}
  >
    <span aria-hidden="true">•••</span>
    <span aria-hidden="true">☰</span>
  </div>
);

function GlassCard({ title, delay, children }: { title: string; delay: number; children: ReactNode }) {
  return (
    <motion.div
      style={{ display: "flex", minHeight: 460 }}
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={viewportOnce}
      transition={{ ...spring, delay }}
    >
      <div
        className="glass"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          borderRadius: 16,
          padding: 16,
          boxShadow: "0 10px 30px rgba(0,0,0,.15)",
        }}
      >
        {topRow}
        <h3 className="hj" style={{ margin: "8px 0 14px", fontSize: 40 }}>
          {title}
        </h3>
        <div className="card" style={{ flex: 1, padding: 18, fontSize: 16, lineHeight: 1.6, borderRadius: 12, position: "relative" }}>
          {children}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="pill"
            style={{
              position: "absolute",
              right: 14,
              bottom: 14,
              width: 38,
              height: 38,
              borderRadius: "50%",
              border: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <UpArrowIcon />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

const photoStyle = (rotate: number): CSSProperties => ({
  width: PHOTO_W,
  height: PHOTO_H,
  border: "6px solid #fff",
  borderRadius: 8,
  objectFit: "cover",
  display: "block",
  transform: `rotate(${rotate}deg)`,
});

export function Audience() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: 900,
        padding: "56px 24px 80px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <img
        src={img.audienceBg}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      <div style={{ position: "relative", textAlign: "center" }}>
        <span
          className="hj"
          style={{
            display: "inline-block",
            background: "rgba(240,240,240,.92)",
            borderRadius: 999,
            padding: "12px clamp(28px, 6vw, 80px)",
            fontSize: "clamp(36px, 5vw, 64px)",
          }}
        >
          Audience Overview
        </span>
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 1240,
          margin: "auto",
          paddingTop: 40,
          display: "flex",
          gap: 28,
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Folder with photos tucked behind it */}
        <div className="audience-folder">
          <div className="audience-folder-inner">
            {folderPhotos.map((p, i) => (
              <motion.div
                key={i}
                style={{ position: "absolute", left: p.left, top: p.top, width: PHOTO_W, height: PHOTO_H }}
                initial={{ opacity: 0, scale: 0.3, x: -40, y: 60 }}
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...spring, delay: p.delay }}
              >
                <img src={p.src} alt={p.alt} loading="lazy" style={photoStyle(p.rotate)} />
              </motion.div>
            ))}
            <motion.div
              className="folder"
              aria-hidden="true"
              style={{ position: "absolute", left: 40, top: 150, width: 340, height: 250 }}
              initial={{ opacity: 0, y: 200 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={spring}
            />
          </div>
        </div>

        {/* Two equal glass cards */}
        <div
          style={{
            flex: "1 1 600px",
            maxWidth: 820,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: 24,
          }}
        >
          <GlassCard title="Who they are" delay={0.7}>
            My audience is made up of <b>curious, tech-engaged professionals and enthusiasts.</b>
            <br />
            <br />
            They are individuals who are drawn to authentic, real-world takes on tech: workspace
            setups, tools, software, and day-in-the-life content that goes beyond a spec sheet.
          </GlassCard>

          <GlassCard title="Audience snapshot" delay={0.85}>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              <li>Ages: 18-34</li>
              <li>International reach, concentrated in India, the US, Canada, Brazil, and Mexico</li>
              <li>Interests: software, hardware, productivity tools, workspace/setup content</li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
