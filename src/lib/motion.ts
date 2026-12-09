import type { Transition, Variants } from "framer-motion";

// Shared spring used for every motion in the site (see BRIEF.md animation rules).
export const spring: Transition = {
  type: "spring",
  stiffness: 70,
  damping: 18,
  mass: 0.9,
};

// Default viewport for whileInView — animate the first time, once.
export const viewportOnce = { once: true, amount: 0.3 } as const;

// A container that staggers its children "one by one".
export const staggerParent = (stagger = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

// Fade + rise (cards, text blocks swiping up).
export const rise = (y = 60): Variants => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: spring },
});

// Fade + scale (titles).
export const fadeScale = (scale = 0.92): Variants => ({
  hidden: { opacity: 0, scale },
  show: { opacity: 1, scale: 1, transition: spring },
});

// Simple fade (photos appearing one by one).
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: spring },
};

// Pop in (scale up from small — folder photos, service cards, notifications).
export const pop = (fromScale = 0.85, y = 60): Variants => ({
  hidden: { opacity: 0, scale: fromScale, y },
  show: { opacity: 1, scale: 1, y: 0, transition: spring },
});

// Bubble arriving like a chat message.
export const bubble: Variants = {
  hidden: { opacity: 0, scale: 0.6, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: spring },
};
