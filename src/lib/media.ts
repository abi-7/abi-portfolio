// All media paths in one place. Files live in /public/assets and are served
// from /assets/<file>. Produced by scripts/convert-media.mjs.
const A = "/assets";

export const img = {
  // Hero photos 01–05
  hero1: `${A}/tech-pic-5.webp`,
  hero2: `${A}/services-page-carousel2.webp`,
  hero3: `${A}/tech-pic-4.webp`,
  hero4: `${A}/tech-pic2.webp`,
  hero5: `${A}/cyber-deck-thumbnail-hero.webp`,
  // About
  aboutBg: `${A}/about-me-background.webp`,
  aboutProfile: `${A}/about-me-profile-pic.webp`,
  aboutRed: `${A}/about-me-1st-pic.webp`,
  aboutDog: `${A}/about-me-2nd-pic.webp`,
  // Audience
  audienceBg: `${A}/audience-overview-background.webp`,
  audienceDesk: `${A}/tech-pic-3.webp`,
  audienceSetup: `${A}/services-page.webp`,
  audienceCoffee: `${A}/tech-pic.webp`,
  // Codédex tiles
  codedexCarousel1: `${A}/codedex-carousel-1.webp`,
  codedexCarousel2: `${A}/codedex-carousel-2.webp`,
  // Metrics
  metricsBg: `${A}/metrics-performance-background.webp`,
  // Services
  servicesBg: `${A}/services-background.webp`,
  soundpeatsThumb: `${A}/soundpeats-thumbnail.webp`,
  servicesPage: `${A}/services-page.webp`,
  servicesCarousel1: `${A}/services-page-carousel-1.webp`,
  servicesCarousel2: `${A}/services-page-carousel2.webp`,
  techKeyboard: `${A}/tech-pic-4.webp`,
  techLatte: `${A}/tech-pic.webp`,
  // Contact
  mePic: `${A}/me-pic.webp`,
};

export const video = {
  soundpeats: { src: `${A}/soundpeats-video.mp4`, poster: `${A}/soundpeats-video-poster.jpg` },
  codedexMain: { src: `${A}/codedex-main-video.mp4`, poster: `${A}/codedex-main-video-poster.jpg` },
  codedexTalk: { src: `${A}/codedex-talkinghead.mp4`, poster: `${A}/codedex-talkinghead-poster.jpg` },
  codedexShort: { src: `${A}/codedex-shortform-video.mp4`, poster: `${A}/codedex-shortform-video-poster.jpg` },
  jobright: { src: `${A}/jobright-ai-video.mp4`, poster: `${A}/jobright-ai-video-poster.jpg` },
};
