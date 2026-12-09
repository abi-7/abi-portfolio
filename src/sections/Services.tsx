import { motion } from "framer-motion";
import { RateCard, type Rate } from "../components/RateCard";
import { img } from "../lib/media";
import { viewportOnce, staggerParent } from "../lib/motion";

const rates: Rate[] = [
  {
    title: "Instagram Reel · $200",
    description: "Posted on @devanddesigns: product demos, unboxings, desk setups & coding tips.",
    usage: "Usage rights available for an extra fee",
    photos: [
      { src: img.soundpeatsThumb, alt: "Soundpeats Reel thumbnail" },
      { src: img.servicesPage, alt: "Desk setup" },
    ],
  },
  {
    title: "Carousel / In-Feed Post · $150",
    description: "Posted on @devanddesigns. My carousels drive steady website traffic for Codédex.",
    usage: "Usage rights available for an extra fee",
    photos: [
      { src: img.servicesCarousel1, alt: "5 Tech YouTubers carousel" },
      { src: img.servicesCarousel2, alt: "5 Data Science Projects carousel" },
    ],
  },
  {
    title: "UGC Video · Custom quote",
    description: "Talking-head, demo or unboxing videos made for your brand's own channels & ads.",
    usage: "Usage rights & whitelisting on request",
    photos: [
      { src: img.techKeyboard, alt: "Keyboard setup" },
      { src: img.techLatte, alt: "Latte and laptop" },
    ],
  },
];

export function Services() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: 900,
        padding: "64px 32px 90px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <img
        src={img.servicesBg}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      <h2
        className="hj"
        style={{ position: "relative", margin: "0 0 clamp(48px, 7vh, 96px)", textAlign: "center", color: "#fff", fontSize: 60, textShadow: "0 3px 12px rgba(0,0,0,.25)" }}
      >
        Services &amp; Rates
      </h2>

      <motion.div
        style={{
          position: "relative",
          width: "100%",
          boxSizing: "border-box",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 clamp(0px, 4vw, 48px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))",
          gap: 28,
        }}
        variants={staggerParent(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {rates.map((r) => (
          <RateCard key={r.title} {...r} />
        ))}
      </motion.div>
    </section>
  );
}
