import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { img } from "../lib/media";
import { spring, viewportOnce, staggerParent } from "../lib/motion";
import { MessageAppIcon } from "../components/Icons";

type Notif = { left: string; top: string; text: string };
const notifs: Notif[] = [
  { left: "0%", top: "0%", text: "9.2K followers across IG & YouTube" },
  { left: "58%", top: "8%", text: "4.4% average engagement rate" },
  { left: "16%", top: "29%", text: "84.5K accounts reached in 30 days" },
  { left: "46%", top: "50%", text: "300K views on my top Reel" },
  { left: "4%", top: "70%", text: "62% of my audience is aged 18–34" },
];

const notifVariant: Variants = {
  hidden: { opacity: 0, y: -20, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: spring },
};

export function Metrics() {
  return (
    <section
      style={{ position: "relative", padding: "64px clamp(20px, 5vw, 72px) 80px", overflow: "hidden", color: "var(--ink)" }}
    >
      <img
        src={img.metricsBg}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      <div style={{ position: "relative", maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start", justifyContent: "space-between" }}>
          <motion.div
            style={{ flex: "0 1 auto", fontSize: "clamp(84px, 11vw, 150px)", color: "#fff", lineHeight: 1, textShadow: "0 4px 18px rgba(0,0,0,.3)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={spring}
          >
            20:26
          </motion.div>

          <motion.div
            className="glass-hover"
            style={{ flex: "0 1 560px", borderRadius: 20, padding: "18px 24px", boxShadow: "0 10px 30px rgba(0,0,0,.15)" }}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ ...spring, delay: 0.25 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--blue)", fontSize: 20, letterSpacing: 2 }}>
              <span aria-hidden="true">•••</span>
              <span aria-hidden="true">☰</span>
            </div>
            <h2 className="hj" style={{ margin: "6px 0 10px", fontSize: "clamp(40px, 5vw, 64px)" }}>
              Metrics &amp; Performance
            </h2>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>
              My content reaches well beyond my followers, with real engagement from a global
              audience of aspiring developers.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="nwrap"
          style={{ marginTop: 40 }}
          variants={staggerParent(0.14, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {notifs.map((n, i) => (
            <motion.div
              key={i}
              className="glass-hover nl"
              variants={notifVariant}
              style={{
                left: n.left,
                top: n.top,
                borderRadius: 20,
                padding: "12px 16px",
                display: "flex",
                gap: 12,
                alignItems: "center",
                boxShadow: "0 10px 28px rgba(0,0,0,.18)",
              }}
            >
              <MessageAppIcon />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  className="ui"
                  style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13, color: "var(--ink-soft)" }}
                >
                  <span>@devanddesigns sent you a message</span>
                  <span style={{ color: "var(--grey)" }}>now</span>
                </div>
                <div className="hj" style={{ fontSize: "clamp(22px, 2.2vw, 30px)", marginTop: 4 }}>
                  {n.text}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
