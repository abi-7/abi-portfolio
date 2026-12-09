// Pause every other <video> on the page when one starts playing,
// so only a single video plays at a time (see BRIEF.md media rules).
export function pauseOtherVideos(current: HTMLVideoElement) {
  document.querySelectorAll("video").forEach((v) => {
    if (v !== current) v.pause();
  });
}

// Smooth-scroll helper for in-page anchors / scroll-to-top buttons.
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
