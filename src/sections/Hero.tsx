import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { img } from "../lib/media";
import { spring } from "../lib/motion";

// Photo + folder sizing (matches the preview's .hp / .fh helpers).
const photoStyle: CSSProperties = {
  width: "clamp(50px, 10.5vw, 178px)",
  aspectRatio: "3 / 4",
  height: "auto",
  borderRadius: 12,
  objectFit: "cover",
  display: "block",
};
const folderSize = {
  width: "clamp(44px, 11vw, 182px)",
  aspectRatio: "1.4",
} satisfies CSSProperties;

type FolderDef = { left: string; top: string; from: "left" | "right"; delay: number };
const folders: FolderDef[] = [
  { left: "2%", top: "30%", from: "left", delay: 0.1 },
  { left: "6%", top: "42%", from: "left", delay: 0.25 },
  { left: "23%", top: "5%", from: "right", delay: 0.35 },
  { left: "72%", top: "74%", from: "right", delay: 0.45 },
];

type PhotoDef = { left: string; top: string; src: string; alt: string; delay: number };
const photos: PhotoDef[] = [
  { left: "18.5%", top: "5%", src: img.hero1, alt: "Matcha next to a laptop with code", delay: 0.4 },
  { left: "78%", top: "5%", src: img.hero2, alt: "Abi holding a coffee in front of a brick wall", delay: 0.5 },
  { left: "85%", top: "22%", src: img.hero3, alt: "Purple desk setup with keyboard", delay: 0.6 },
  { left: "22%", top: "64%", src: img.hero4, alt: "Cold brew next to a laptop outdoors", delay: 0.7 },
  { left: "75%", top: "63%", src: img.hero5, alt: "Cyber Decks video thumbnail", delay: 0.8 },
];

export function Hero() {
  return (
    <section
      className="grid hero"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div
        className="hero-stage"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 1600,
        }}
      >
        {folders.map((f, i) => (
          <motion.div
            key={i}
            className="folder"
            aria-hidden="true"
            style={{ position: "absolute", left: f.left, top: f.top, ...folderSize }}
            initial={{
              opacity: 0,
              x: f.from === "left" ? -160 : 160,
              rotate: f.from === "left" ? -10 : 10,
            }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ ...spring, delay: f.delay }}
          />
        ))}

        {/* Title */}
        <motion.div
          style={{ position: "absolute", left: 0, right: 0, top: "45%", textAlign: "center" }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...spring, delay: 0.55 }}
        >
          <h1 className="hj" style={{ fontSize: "clamp(38px, 9.4vw, 158px)", letterSpacing: 2 }}>
            Content Creator
          </h1>
          <div
            style={{
              fontSize: "clamp(18px, 4.3vw, 66px)",
              fontStyle: "italic",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </div>
        </motion.div>

        {photos.map((p, i) => (
          <motion.div
            key={i}
            style={{ position: "absolute", left: p.left, top: p.top }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring, delay: p.delay }}
          >
            <img src={p.src} alt={p.alt} style={photoStyle} />
          </motion.div>
        ))}

        {/* Chat bubbles pop in last */}
        <motion.div
          className="pill"
          style={{
            position: "absolute",
            left: "59%",
            top: "26%",
            padding: "0.5em 1.15em",
            fontSize: "clamp(14px, 2.1vw, 28px)",
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...spring, delay: 0.9 }}
        >
          @devanddesigns
        </motion.div>
        <motion.div
          className="pill"
          style={{
            position: "absolute",
            left: "50%",
            top: "35%",
            padding: "0.5em 1.15em",
            fontSize: "clamp(14px, 2.1vw, 28px)",
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...spring, delay: 1.0 }}
        >
          Abigail Ferreira
        </motion.div>
      </div>
    </section>
  );
}
