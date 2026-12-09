import { useState, type CSSProperties, type FormEvent } from "react";
import { motion } from "framer-motion";
import { img } from "../lib/media";
import { spring, viewportOnce, staggerParent, bubble } from "../lib/motion";
import { UpArrowIcon, InstagramIcon } from "../components/Icons";

type Status = "idle" | "sending" | "success" | "error";

const labelStyle: CSSProperties = {
  fontSize: 14,
  display: "flex",
  flexDirection: "column",
  gap: 6,
};

const bubbleStyle = {
  display: "block",
  width: "fit-content",
  borderRadius: "22px 22px 22px 6px",
  padding: "14px 20px",
  fontSize: 20,
  maxWidth: 360,
} satisfies CSSProperties;

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const params = new URLSearchParams();
    data.forEach((value, key) => params.append(key, String(value)));

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="grid" style={{ padding: "80px 32px 100px" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", gap: 40, flexWrap: "wrap", alignItems: "flex-start" }}>
        {/* Left: stacked photos sliding in one by one */}
        <motion.div
          style={{ flex: "0 1 360px", display: "flex", flexDirection: "column", gap: 20 }}
          variants={staggerParent(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.img
            variants={{ hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0, transition: spring } }}
            src={img.aboutRed}
            alt="Abi in a red top"
            loading="lazy"
            style={{ width: "100%", aspectRatio: "4 / 5", border: "6px solid #fff", boxShadow: "0 10px 26px rgba(0,0,0,.18)", objectFit: "cover", display: "block" }}
          />
          <motion.img
            variants={{ hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0, transition: spring } }}
            src={img.mePic}
            alt="Mirror selfie, hot people drink cold brew"
            loading="lazy"
            style={{ width: "100%", aspectRatio: "16 / 10", border: "6px solid #fff", boxShadow: "0 8px 22px rgba(0,0,0,.15)", objectFit: "cover", display: "block" }}
          />
        </motion.div>

        {/* Right: bubbles + form + details */}
        <div style={{ flex: "1.4 1 480px" }}>
          <motion.div
            className="pill ui"
            style={bubbleStyle}
            variants={bubble}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            Let&rsquo;s create content that feels natural, elevated, and made to connect.
          </motion.div>
          <motion.div
            className="pill ui"
            style={{ ...bubbleStyle, marginTop: 12 }}
            variants={bubble}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={{ delay: 0.15 }}
          >
            I&rsquo;m open to brand collabs, UGC projects, &amp; creative partnerships.
          </motion.div>

          {status === "success" ? (
            <div className="card ui" style={{ marginTop: 28, padding: 28, fontSize: 18 }}>
              Thanks! Your message is on its way. I&rsquo;ll get back to you soon.
            </div>
          ) : (
            <motion.form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={onSubmit}
              className="card"
              style={{
                marginTop: 28,
                padding: 28,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))",
                gap: 16,
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...spring, delay: 0.3 }}
            >
              {/* Netlify plumbing */}
              <input type="hidden" name="form-name" value="contact" />
              <p hidden>
                <label>
                  Don&rsquo;t fill this out if you&rsquo;re human: <input name="bot-field" />
                </label>
              </p>

              <label className="ui" style={labelStyle}>
                Name
                <input className="field" name="name" required />
              </label>
              <label className="ui" style={labelStyle}>
                Email
                <input className="field" name="email" type="email" required />
              </label>
              <label className="ui" style={labelStyle}>
                Brand
                <input className="field" name="brand" />
              </label>
              <label className="ui" style={labelStyle}>
                Budget (optional)
                <input className="field" name="budget" />
              </label>
              <label className="ui" style={{ ...labelStyle, gridColumn: "1 / -1" }}>
                Message
                <textarea className="field" name="message" rows={5} required />
              </label>

              <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <span className="ui" style={{ fontSize: 15 }}>
                  Looking forward to creating something together!
                </span>
                <button
                  type="submit"
                  className="pill"
                  disabled={status === "sending"}
                  style={{
                    border: 0,
                    padding: "14px 28px",
                    fontSize: 16,
                    cursor: status === "sending" ? "default" : "pointer",
                    display: "flex",
                    gap: 8,
                    alignItems: "center",
                    opacity: status === "sending" ? 0.7 : 1,
                  }}
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                  {status !== "sending" && <UpArrowIcon />}
                </button>
              </div>

              {status === "error" && (
                <div className="ui" style={{ gridColumn: "1 / -1", color: "var(--blue-dark)", fontSize: 15 }}>
                  Something went wrong. Please email{" "}
                  <a href="mailto:devanddesigns.collabs@gmail.com">devanddesigns.collabs@gmail.com</a>.
                </div>
              )}
            </motion.form>
          )}

          <div className="ui" style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 8, fontSize: 16 }}>
            <div>
              Email: <a href="mailto:devanddesigns.collabs@gmail.com">devanddesigns.collabs@gmail.com</a>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <InstagramIcon />
              <a href="https://www.instagram.com/devanddesigns/" target="_blank" rel="noopener noreferrer">
                Instagram: @devanddesigns
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
