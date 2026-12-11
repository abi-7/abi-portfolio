import { motion } from "framer-motion";
import { NotesCard } from "../components/NotesCard";
import { spring, viewportOnce, staggerParent } from "../lib/motion";

const steps = [
  {
    title: "01. Brief & product test",
    body: "You share your goals and key messages. I try the product myself first, so my take is honest and specific.",
  },
  {
    title: "02. Concept & hook",
    body: "I match your product to a format that already performs for me (like an unboxing, demo or carousel) and send the idea for approval. Or follow a specific brief provided by you.",
  },
  {
    title: "03. Film & edit",
    body: "I film, edit and caption everything in my style, then share a draft so you can give feedback (& revisions if needed) before it goes live.",
  },
  {
    title: "04. Post & report",
    body: "Content goes live on my page or is delivered for your ads, and I share the final results with you!",
  },
];

export function Process() {
  return (
    <section className="grid" style={{ padding: "80px 32px 100px" }}>
      <motion.h2
        className="hj"
        style={{
          margin: "0 0 48px",
          padding: "0 8px",
          textAlign: "center",
          fontSize: "clamp(56px, 7vw, 88px)",
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={spring}
      >
        Content creation process
      </motion.h2>

      <motion.div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(420px, 100%), 1fr))",
          gap: 32,
        }}
        variants={staggerParent(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {steps.map((s) => (
          <NotesCard key={s.title} title={s.title} body={s.body} />
        ))}
      </motion.div>
    </section>
  );
}
