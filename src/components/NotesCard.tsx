import { motion } from "framer-motion";
import { rise } from "../lib/motion";

type Props = { title: string; body: string };

/**
 * An iPhone Notes-style card: top chrome row, divider, a "selected"
 * (highlighted) Handjet title, then Space Mono body text.
 * Animation is driven by the parent's staggered container.
 */
export function NotesCard({ title, body }: Props) {
  return (
    <motion.div
      className="card"
      style={{ padding: "18px 22px 24px", background: "linear-gradient(180deg, #fff, #EDEDED)" }}
      variants={rise(60)}
    >
      <div className="ui" style={{ display: "flex", justifyContent: "space-between", color: "var(--blue)", fontSize: 14 }}>
        <span>‹ Notes</span>
        <span>Done</span>
      </div>
      <hr style={{ border: 0, borderTop: "1px solid #C7D0D8", margin: "10px 0 14px" }} />
      <h3
        className="hj"
        style={{
          margin: "0 0 14px",
          fontSize: 44,
          display: "inline-block",
          background: "var(--blue-pale)",
          borderLeft: "3px solid var(--blue)",
          borderRight: "3px solid var(--blue)",
          padding: "2px 6px",
        }}
      >
        {title}
      </h3>
      <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>{body}</p>
    </motion.div>
  );
}
