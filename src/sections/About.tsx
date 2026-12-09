import { motion } from "framer-motion";
import { img } from "../lib/media";
import { spring, viewportOnce } from "../lib/motion";
import { PinIcon } from "../components/Icons";

const tags = ["Education", "Technology", "Productivity", "Animal Lover"];

export function About() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: 860,
        padding: "90px 24px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <img
        src={img.aboutBg}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 80%",
        }}
      />

      <motion.div
        className="card"
        style={{
          position: "relative",
          maxWidth: 1180,
          margin: "0 auto",
          padding: "28px 36px 36px",
          borderRadius: 24,
        }}
        initial={{ opacity: 0, y: 200 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={spring}
      >
        {/* Header: profile + name + location + pills */}
        <motion.div
          style={{
            display: "flex",
            gap: 24,
            alignItems: "center",
            flexWrap: "wrap",
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...spring, delay: 0.15 }}
        >
          <img
            src={img.aboutProfile}
            alt="Portrait of Abigail Ferreira"
            style={{
              width: 150,
              height: 150,
              borderRadius: 14,
              objectFit: "cover",
              display: "block",
            }}
          />
          <div style={{ flex: "1 1 400px" }}>
            <h2 className="hj" style={{ fontSize: "clamp(48px, 6vw, 84px)" }}>
              Hey, I&rsquo;m Abigail Ferreira
            </h2>
            <div
              className="ui"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                margin: "8px 0 14px",
                fontStyle: "italic",
                color: "var(--ink-soft)",
              }}
            >
              <PinIcon />
              Winnipeg, Manitoba - Canada
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {tags.map((t) => (
                <span
                  key={t}
                  className="pill"
                  style={{ padding: "6px 16px", fontSize: 16 }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <hr
          style={{
            border: 0,
            borderTop: "1.5px solid var(--grey)",
            margin: "24px 0",
          }}
        />

        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <motion.div
            style={{
              display: "flex",
              gap: 14,
              flex: "0 1 auto",
              maxWidth: "100%",
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ ...spring, delay: 0.25 }}
          >
            <img
              src={img.aboutRed}
              alt="Abi in a red top holding an iced drink"
              loading="lazy"
              style={{
                width: "clamp(130px, 17vw, 220px)",
                minWidth: 0,
                aspectRatio: "2 / 3",
                height: "auto",
                borderRadius: 12,
                objectFit: "cover",
                display: "block",
              }}
            />
            <img
              src={img.aboutDog}
              alt="Abi with a husky puppy"
              loading="lazy"
              style={{
                width: "clamp(130px, 17vw, 220px)",
                minWidth: 0,
                aspectRatio: "2 / 3",
                height: "auto",
                borderRadius: 12,
                objectFit: "cover",
                display: "block",
              }}
            />
          </motion.div>

          <motion.div
            style={{ flex: "1 1 360px", fontSize: 16, lineHeight: 1.55 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ ...spring, delay: 0.5 }}
          >
            <p style={{ margin: "0 0 16px" }}>
              I'm Abi, a tech content creator and observability engineer based
              in Winnipeg. I run @devanddesigns, where I make tech feel less
              intimidating through coding tips and educational Reels.
            </p>
            <p style={{ margin: "0 0 16px" }}>
              I explain real technical stuff in a way that's actually fun to
              watch. With a 4.4% engagement rate and 31.8K accounts engaged last
              month, my community trusts me to recommend tools that actually
              work.
            </p>
            <p style={{ margin: 0 }}>
              When I'm not coding or creating, I volunteer with Manitoba Animal
              Alliance - a local animal rescue organization - as an event
              coordinator and fundraising team member, helping rescue dogs and
              caring for fosters until they find their homes.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
