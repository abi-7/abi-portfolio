import { useState } from "react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { img, video } from "../lib/media";
import { spring, viewportOnce } from "../lib/motion";
import { PhoneVideo } from "../components/PhoneVideo";
import { Lightbox } from "../components/Lightbox";
import { BackArrowIcon, HamburgerIcon } from "../components/Icons";
import { scrollToId, scrollToTop } from "../lib/video";

const sectionStyle = {
  maxWidth: 1680,
  margin: "0 auto",
  padding: "72px clamp(24px, 5vw, 112px) 104px",
  boxSizing: "border-box",
  display: "flex",
  gap: 56,
  flexWrap: "wrap",
  alignItems: "center",
} as const;

const riseProps = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: viewportOnce,
  transition: spring,
} as const;

function BriefBlock({ label, items }: { label: string; items: ReactNode[] }) {
  return (
    <>
      <b style={{ color: "var(--blue)" }}>{label}</b>
      <ul style={{ margin: "2px 0 8px", paddingLeft: 20 }}>
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </>
  );
}

const menuLinks = [
  { id: "soundpeats", label: "Soundpeats" },
  { id: "codedex", label: "Codédex" },
  { id: "jobright", label: "Jobright" },
];

function Header() {
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "rgba(255,255,255,.92)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: "1.5px solid var(--grey)",
      }}
    >
      <div
        style={{
          maxWidth: "var(--maxw)",
          margin: "0 auto",
          padding: "14px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          style={{ display: "flex", padding: 8, background: "none", border: 0, cursor: "pointer" }}
        >
          <BackArrowIcon />
        </button>

        <span
          className="ui"
          style={{
            background: "#EDEDED",
            borderRadius: 999,
            padding: "8px clamp(14px, 5vw, 60px)",
            fontSize: "clamp(12px, 1.4vw, 16px)",
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          Brand Collaboration
        </span>

        <button
          type="button"
          aria-label="Brand menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          style={{ background: "none", border: 0, padding: 8, cursor: "pointer" }}
        >
          <HamburgerIcon />
        </button>
      </div>

      {open && (
        <nav
          className="card ui"
          style={{
            position: "absolute",
            right: 32,
            top: 64,
            padding: 8,
            display: "flex",
            flexDirection: "column",
            minWidth: 200,
          }}
        >
          {menuLinks.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => go(m.id)}
              style={{
                padding: "12px 16px",
                fontSize: 17,
                textAlign: "left",
                background: "none",
                border: 0,
                cursor: "pointer",
                color: "var(--blue)",
                fontFamily: "inherit",
              }}
            >
              {m.label}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}

export function Brands() {
  const [lightbox, setLightbox] = useState<{ src: string; label: string } | null>(null);

  return (
    <div className="grid" style={{ position: "relative" }}>
      <Header />

      {/* ---- Soundpeats ---- */}
      <section id="soundpeats" style={sectionStyle}>
        <motion.div style={{ flex: "1 1 480px" }} {...riseProps}>
          <h2 className="hj" style={{ fontSize: "clamp(56px, 9vw, 128px)" }}>
            Soundpeats
          </h2>
          <span className="pill" style={{ display: "inline-block", padding: "6px 22px", fontSize: 18, margin: "10px 0 18px" }}>
            Tech &amp; Audio
          </span>
          <p style={{ margin: "0 0 18px", fontSize: 20, lineHeight: 1.55 }}>
            A gifted collab for the Soundpeats Air6HS earbuds: a short-form vertical video showing
            how they fit into my everyday routine.
          </p>
          <div style={{ fontSize: 17, lineHeight: 1.55 }}>
            <BriefBlock
              label="The Brief:"
              items={[
                "Short-form vertical video, 1080p or higher",
                "Natural, engaging and experience-based",
                "Product link, discount code & brand tags in caption",
              ]}
            />
            <BriefBlock
              label="Key Points Requested Covered:"
              items={[
                "Semi-in-ear design & all-day comfort",
                "LDAC Hi-Res audio demo",
                "54-hour battery & quick charge",
                "AI call noise reduction, tested in real life",
              ]}
            />
          </div>
        </motion.div>
        <motion.div style={{ flex: "1 1 420px", display: "flex", justifyContent: "center" }} {...riseProps}>
          <PhoneVideo src={video.soundpeats.src} poster={video.soundpeats.poster} label="Play Soundpeats video" width={300} />
        </motion.div>
      </section>

      {/* ---- Codédex ---- */}
      <section id="codedex" style={sectionStyle}>
        <motion.div
          className="ui"
          style={{
            flex: "0 1 420px",
            background: "rgba(240,240,240,.9)",
            borderRadius: 16,
            padding: 22,
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 18,
            fontSize: 14,
            textAlign: "center",
          }}
          {...riseProps}
        >
          <div style={{ gridColumn: "1 / -1", color: "var(--blue)", fontSize: 22, letterSpacing: 2, textAlign: "left" }} aria-hidden="true">
            •••
          </div>
          <FileTile
            poster={video.codedexTalk.poster}
            label="Talking-Head.mp4"
            onOpen={() => setLightbox({ src: video.codedexTalk.src, label: "Codédex talking-head video" })}
          />
          <FileTile
            poster={video.codedexShort.poster}
            label="Short-Form.mp4"
            onOpen={() => setLightbox({ src: video.codedexShort.src, label: "Codédex short-form video" })}
          />
          <ImageTile src={img.codedexCarousel1} alt="Codédex carousel: programming languages to know" label="Carousel.jpg" />
          <ImageTile src={img.codedexCarousel2} alt="Codédex carousel: 4 Data Science Projects" label="Carousel.jpg" />
        </motion.div>

        <motion.div className="codedex-phone" {...riseProps}>
          <PhoneVideo src={video.codedexMain.src} poster={video.codedexMain.poster} label="Play Codédex video" width={280} />
          <div className="ui" style={{ fontSize: 17, marginTop: 12 }}>
            120K+ Views
          </div>
        </motion.div>

        <motion.div className="codedex-text" style={{ flex: "1 1 380px" }} {...riseProps}>
          <h2 className="hj" style={{ fontSize: "clamp(56px, 9vw, 128px)" }}>
            Codédex
          </h2>
          <span className="pill" style={{ display: "inline-block", padding: "6px 22px", fontSize: 18, margin: "10px 0 18px" }}>
            Creator Program · EdTech
          </span>
          <p style={{ margin: "0 0 16px", fontSize: 20, lineHeight: 1.55 }}>
            I run{" "}
            <a href="https://www.instagram.com/abicodes.exe/" target="_blank" rel="noopener noreferrer">
              @abicodes.exe
            </a>
            , a UGC account for{" "}
            <a href="https://www.codedex.io" target="_blank" rel="noopener noreferrer">
              Codédex
            </a>{" "}
            that I built from scratch in under a year by testing viral formats and iterating on what
            works.
          </p>
          <div style={{ fontSize: 18, lineHeight: 1.55 }}>
            Content Delivered:
            <ul style={{ margin: "4px 0 0", paddingLeft: 20 }}>
              <li>10 videos per month: short-form, talking-head &amp; long-form</li>
              <li>Carousels that drive website traffic &amp; new users</li>
              <li>Reels regularly reaching 100K+ views</li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* ---- Jobright ---- */}
      <section id="jobright" style={{ ...sectionStyle, padding: "64px clamp(20px, 6vw, 96px) 110px" }}>
        <motion.div style={{ flex: "1 1 520px" }} {...riseProps}>
          <h2 className="hj" style={{ fontSize: "clamp(56px, 9vw, 128px)" }}>
            Jobright
          </h2>
          <span className="pill" style={{ display: "inline-block", padding: "6px 22px", fontSize: 18, margin: "10px 0 18px" }}>
            AI · Career Tech
          </span>
          <p style={{ margin: "0 0 18px", fontSize: 20, lineHeight: 1.55 }}>
            A paid Instagram Reel for{" "}
            <a href="https://jobright.ai" target="_blank" rel="noopener noreferrer">
              Jobright.ai
            </a>
            , the AI-powered job search assistant, made for my community of designers and students.
          </p>
          <div style={{ fontSize: 17, lineHeight: 1.55 }}>
            <BriefBlock
              label="The Brief:"
              items={[
                "1 organic Instagram Reel",
                "Script & draft reviewed by Jobright before posting",
                "Tagged @Jobright.ai and live on my profile for 1+ year",
              ]}
            />
            <BriefBlock
              label="Campaign Angle:"
              items={[
                "Helping creatives, students & early-career professionals",
                "Finding better-fit opportunities more efficiently",
                "Authentic to my designer & student audience",
              ]}
            />
          </div>
        </motion.div>
        <motion.div style={{ flex: "1 1 320px", display: "flex", justifyContent: "center" }} {...riseProps}>
          <PhoneVideo src={video.jobright.src} poster={video.jobright.poster} label="Play Jobright video" width={320} />
        </motion.div>
      </section>

      {lightbox && <Lightbox src={lightbox.src} label={lightbox.label} onClose={() => setLightbox(null)} />}
    </div>
  );
}

function FileTile({ poster, label, onOpen }: { poster: string; label: string; onOpen: () => void }) {
  return (
    <div>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Play ${label}`}
        style={{ display: "block", width: "100%", padding: 0, border: 0, background: "none", cursor: "pointer" }}
      >
        <img
          src={poster}
          alt=""
          loading="lazy"
          style={{ display: "block", width: "100%", aspectRatio: "3 / 4", objectFit: "cover", border: "4px solid #fff", boxSizing: "border-box", background: "#000" }}
        />
      </button>
      <span>▶ {label}</span>
    </div>
  );
}

function ImageTile({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <div>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ display: "block", width: "100%", aspectRatio: "3 / 4", objectFit: "cover", border: "4px solid #fff", boxSizing: "border-box" }}
      />
      <span>{label}</span>
    </div>
  );
}
