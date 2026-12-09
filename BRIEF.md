# Portfolio Website – Claude Code Build Brief

Dec 8, 2026 · @Abi

## How to use this brief

Paste this whole document into Claude Code as your first message. It tells Claude Code to build Abigail Ferreira's (@devanddesigns) content creator portfolio as one scrolling page that matches the Canva design "content Creator Portfolio Presentation (Website)" and the clickable preview.

Before you paste it:

1. Create an empty folder for the site, for example `abi-portfolio`, and open Claude Code in it.
2. Put every photo and video in a folder named `assets` inside it. Use the file names from the Media list in this brief, or tell Claude Code which file is which.
3. Keep the Canva design and the [clickable preview](https://claude.ai/artifact/A1uNXJ5zp8wQeryDXsiMoy) open so you can compare as it builds.

**Instruction to Claude Code:** Build exactly what this brief describes. Ask before adding anything that is not in it. Use the exact copy below, character for character. When a media file is missing, show a labelled grey placeholder and list it at the end.

## Tech stack and setup

Use Vite + React + TypeScript with Framer Motion for every animation. Use plain CSS (CSS Modules or one global stylesheet). Do not use Tailwind or a UI kit.

- **Scaffold:** `npm create vite@latest . -- --template react-ts`, then `npm i framer-motion`.
- **Structure:** `src/sections/` holds one component per section (Hero, About, Audience, Brands, Metrics, Process, Services, Contact). `src/components/` holds shared parts (Folder, Pill, PhoneVideo, NotificationCard, NotesCard, RateCard).
- **Media:** copy `/assets` to `public/assets/` and reference it as `/assets/<file>`.
- **Fonts:** load from Google Fonts in `index.html`: Handjet (400, 600), Space Mono (400, 700, italic 400), Inter (400, 500, 600), with `display=swap`.
- **Hosting:** Netlify. Add `netlify.toml` with `build.command = "npm run build"` and `build.publish = "dist"`.
- **SEO:** title "Abigail Ferreira, Content Creator Portfolio", a meta description from the About bio, and an Open Graph image using hero photo 01.
- Run `npm run build` at the end and fix every error and warning.

## Design tokens

The colors below come straight from the Canva file. Put them in CSS variables in `:root` and use only these.

| Token | Value | Used for |
| --- | --- | --- |
| `--blue` | #0066FF | Main accent: pills, links, icons, buttons, folder base |
| `--blue-mid` | #3B88FE | Top of blue gradients |
| `--blue-light` | #B8D4FF | Folder highlight, input borders |
| `--blue-pale` | #DBE9FF | Placeholders, secondary buttons, text highlight |
| `--blue-dark` | #004AB8 | Link hover |
| `--ink` | #000000 | Body text, headings |
| `--ink-soft` | #2E2E2E | Secondary text (location, notification labels) |
| `--grey` | #555555 | Divider lines |
| `--grid-line` | #E1E1E1 | Grid background lines |
| `--paper` | #F8F8F8 / #FFFFFF | Cards, page background |

**Fonts**

| Role | Font | Notes |
| --- | --- | --- |
| Display headings | Handjet 400 | Always uppercase, line-height 0.9. Brand names about 128px, section titles 60 to 88px |
| Body text, "20:26" clock, "PORTFOLIO" | Space Mono | 16 to 18px, line-height 1.5. "PORTFOLIO" is italic and letter-spaced |
| Tags, buttons, labels, UI chrome | Inter 400 to 600 | 13 to 22px |

**Shared pieces**

- **Grid background:** white with 1px #E1E1E1 lines every 56px, using two `linear-gradient`s.
- **Pill:** `linear-gradient(180deg, #3B88FE, #0066FF)`, white Inter text, fully rounded.
- **Folder:** draw it in CSS or SVG, not as an image. The body uses a gradient from #8DB9FF to #3B88FE to #0066FF with 12px corners. Add a tab on the top-left that is 42% wide and #6FA6FF, plus a soft blue shadow.
- **Glass card:** `rgba(255,255,255,0.55)` with `backdrop-filter: blur(12px)`, 14 to 18px radius and a soft shadow. Top row has blue "•••" on the left and a blue hamburger icon on the right.
- **Photo frame:** 12px radius. Hero photos get a small blue circle badge with a white check at the bottom-right.

## Sections, copy and animations

The page is one scroll with 10 sections in this order. Each Canva page is 1366×768, so each section is at least one screen tall on desktop.

**Animation rules (all sections)**

- Use Framer Motion `whileInView` with `viewport={{ once: true, amount: 0.3 }}` so things animate the first time they scroll into view.
- Use a spring for motion: `{ type: "spring", stiffness: 70, damping: 18, mass: 0.9 }`. Use 0.12s `staggerChildren` for "one by one" items.
- A background image is always visible first. The content on top animates after it.
- Wrap the app in `<MotionConfig reducedMotion="user">` so visitors who turn off motion see everything without animation.
- Videos never autoplay (see Media rules).

### 1. Hero

Grid background. Center text: "CONTENT CREATOR" in Handjet, about 128px, with "PORTFOLIO" below it in Space Mono italic, letter-spaced. Five photos are spread around as in Canva, with NO number labels: one top-left, two top-right, one bottom-left, one bottom-right. Photos and folders scale with the screen width, about 56 to 112px wide for photos. Two blue pill chat bubbles near the center-right say "@devanddesigns" and "Abigail Ferreira". Four folders: two stacked mid-left, one top-left by photo 01, and one bottom-right by photo 05.

- **Animation (on page load):** folders slide in from off-screen, the left ones from the left and the others from the right, with a slight rotation that settles to 0. Stagger them by 0.15s. Then the title fades and scales from 0.92, the photos fade in one by one, and the chat bubbles pop in last.

### 2. About

Full-bleed background photo of the harbour at dusk. A white rounded card on top holds:

- Profile photo, then "HEY, I’M ABIGAIL FERREIRA" (Handjet), a location pin with "Winnipeg, Manitoba - Canada" (Inter italic), and pills: Education, Technology, Productivity, Coffee Lover.
- A divider, then two photos side by side (red top; with the dog), and the bio on the right.
- Bio, three paragraphs exactly: "I'm Abi, a tech content creator and observability engineer based in Winnipeg. I run @devanddesigns, where I make tech feel less intimidating through coding tips and educational Reels." / "I explain real technical stuff in a way that's actually fun to watch. With a 4.4% engagement rate and 31.8K accounts engaged last month, my community trusts me to recommend tools that actually work." / "When I'm not coding or creating, I volunteer with Manitoba Animal Alliance as an event coordinator and fundraising team member, helping rescue dogs from up north and caring for fosters until they find their homes."
- **Animation:** the background shows first. As the visitor scrolls, the whole card swipes up from the bottom (y: 160 → 0, opacity 0 → 1). Inside the card, the header and images appear first, then the bio text fades up after them.

### 3. Audience overview

Full-bleed background photo (forest and mountains). There is NO top bar, back arrow or hamburger here. Only a large light grey pill at the top center says "AUDIENCE OVERVIEW" (Handjet, about 64px). The folder and both cards are centered vertically and horizontally in the photo, and the cards are at least 460px tall.

- Left: a large blue folder with three photos tucked behind it (desk, coffee, setup), rotated like in Canva.
- Right: two glass cards, side by side and always exactly the same width and height (CSS grid, stretch). They stack on phones. "WHO THEY ARE": "My audience is made up of **curious, tech-engaged professionals and enthusiasts.**" + "They are individuals who are drawn to authentic, real-world takes on tech: workspace setups, tools, software, and day-in-the-life content that goes beyond a spec sheet." "AUDIENCE SNAPSHOT" bullets: "Ages: 18-34", "International reach, concentrated in India, the US, Canada, Brazil, and Mexico", "Interests: software, hardware, productivity tools, workspace/setup content". Each card has a small blue circular up-arrow button at the bottom-right that scrolls to the top.
- **Animation order:** background, then the folder swoops up from the bottom. Then the photos pop out of the folder one by one (scale 0.3 → 1, moving up and out to their rotated spots). Then "Who they are" slides in, then "Audience snapshot".

### 4 to 6. Brand collaborations

Grid background for all three. Content max width is 1180px with side padding of clamp(20px, 6vw, 96px), so everything sits toward the middle. Use ONE header bar for the whole group, sticky at the top while these three sections scroll. It has a blue back arrow on the left (scrolls to top), a grey pill "BRAND COLLABORATION" in the center, and a blue hamburger on the right. The hamburger opens a small dropdown with Soundpeats, Codédex and Jobright, and each one smooth-scrolls to its section. The brands still appear one after another as the visitor scrolls. Each brand's text and phones fade up on scroll.

**Soundpeats** (text left, two phone videos right). Pill: "Tech & Audio". Copy: "A gifted collab for the Soundpeats Air6HS earbuds: a short-form vertical video showing how they fit into my everyday routine." Blue bold "The Brief:" with bullets "Short-form vertical video, 1080p or higher", "Natural, engaging and experience-based", "Product link, discount code & brand tags in caption". Blue bold "Key Points Requested Covered:" with bullets "Semi-in-ear design & all-day comfort", "LDAC Hi-Res audio demo", "54-hour battery & quick charge", "AI call noise reduction, tested in real life".

**Codédex** (left: a grey panel with "•••" and four file tiles labelled Talking-Head.mp4, Short-Form.mp4, Short-Form.mp4, Carousel.jpg; center: a phone video captioned "120K+ Views"; right: text). Pill: "Creator Program · EdTech". Copy: "I run [@abicodes.exe](https://www.instagram.com/abicodes.exe/), a UGC account for [Codédex](https://www.codedex.io) that I built from scratch in under a year by testing viral formats and iterating on what works." "Content Delivered:" bullets "10 videos per month: short-form, talking-head & long-form", "Carousels that drive website traffic & new users", "Reels regularly reaching 100K+ views". The three .mp4 tiles open their video in a lightbox when clicked.

**Jobright** (text left, one phone video right). Pill: "AI · Career Tech". Copy: "A paid Instagram Reel for [Jobright.ai](https://jobright.ai), the AI-powered job search assistant, made for my community of designers and students." "The Brief:" bullets "1 organic Instagram Reel", "Script & draft reviewed by Jobright before posting", "Tagged @Jobright.ai and live on my profile for 1+ year". "Campaign Angle:" bullets "Helping creatives, students & early-career professionals", "Finding better-fit opportunities more efficiently", "Authentic to my designer & student audience".

### 7. Metrics & performance

Keep the layout exactly as in Canva. Full-bleed city street photo. "20:26" is large and white in Space Mono at the top-left. A glass card on the right reads "METRICS & PERFORMANCE" with "My content reaches well beyond my followers, with real engagement from a global audience of aspiring developers." Five notification cards are spread out below, like a phone lock screen, not in a grid. Each card is about 40% wide and absolutely positioned (left/top): 1 at 0%/0%, 2 at 58%/8%, 3 at 16%/29%, 4 at 46%/50%, 5 at 4%/70%, in a 440px-tall area. On phones they stack. Each card has a 20px radius, the app icon on the left, and "now" at the top-right. Each has a blue chat app icon, "@devanddesigns sent you a message" (Inter, #2E2E2E), and a Handjet line:

1. 9.2K followers across IG & YouTube
2. 4.4% average engagement rate
3. 84.5K accounts reached in 30 days
4. 300K views on my top Reel
5. 62% of my audience is aged 18–34

- **Animation:** the background and "20:26" appear first. Then the Metrics card pops in, then the notifications one by one from top to bottom, like phone notifications (y: -20 → 0, scale 0.96 → 1, opacity 0 → 1).
- **Hover:** the cards are semi-transparent at rest and go fully opaque white on hover (0.25s transition).

### 8. Content creation process

Grid background. No top bar, back arrow or hamburger. Only the centered heading "CONTENT CREATION PROCESS" (Handjet). Below it is a 2×2 grid of iPhone Notes-style cards. Each card has a top row with blue "‹ Notes" on the left and share/menu icons plus "Done" on the right, then a thin divider. The title is in Handjet, shown as "selected" text (pale blue #DBE9FF highlight with blue caret handles at each end), followed by Space Mono body text.

1. **01. Brief & product test**: "You share your goals and key messages. I try the product myself first, so my take is honest and specific."
2. **02. Concept & hook**: "I match your product to a format that already performs for me, like an unboxing, demo or carousel, and send the idea for approval."
3. **03. Film & edit**: "I film, edit and caption everything in my style, then share a draft so you can give feedback before it goes live."
4. **04. Post & report**: "Content goes live on my page or is delivered for your ads, and I share the results with you after."

- **Animation:** the heading fades up, then the cards fade up one by one.

### 9. Services & rates

Keep this exactly as in Canva. Full-bleed ocean photo, with "SERVICES & RATES" in white Handjet at the top. There are three white cards, styled like map place cards. Each has two small blue round icons at the top-right, then a bold title, description, blue bold usage line, a button row (filled blue "Directions", then light "Call", "Saved", "Share" with icons), and two photos at the bottom.

| Title | Description | Usage line |
| --- | --- | --- |
| Instagram Reel · $200 | Posted on @devanddesigns: product demos, unboxings, desk setups & coding tips. | Usage rights available for an extra fee |
| Carousel / In-Feed Post · $150 | Posted on @devanddesigns. My carousels drive steady website traffic for Codédex. | Usage rights available for an extra fee |
| UGC Video · Custom quote | Talking-head, demo or unboxing videos made for your brand's own channels & ads. | Usage rights & whitelisting on request |

- All four buttons on every card smooth-scroll to the Contact section. Center the title and the three cards vertically and horizontally in the photo. Max content width is about 1080px. Cards are at least 540px tall, with the photos (170px tall) pinned to the bottom.
- **Animation:** the background and title show first. Then the three cards pop in one at a time, left to right (scale 0.85 → 1, y: 60 → 0).

### 10. Contact

Grid background, the same photos as the Canva page, and a working form. This page can be restyled. Layout: photos stacked on the left (red-top photo, "cold brew" mirror photo), and the right column has:

- Two blue chat bubbles: "Let’s create content that feels natural, elevated, and made to connect." and "I’m open to brand collabs, UGC projects, & creative partnerships."
- The contact form (see Contact form section). Above the submit button is a grey message bubble: "Looking forward to creating something together!"
- Contact details: "Email: devanddesigns.collabs@gmail.com" (mailto link) and an Instagram icon linking to [@devanddesigns](https://www.instagram.com/devanddesigns/). List no other socials.
- **Animation:** the photos slide in from the left one by one, the bubbles pop in like messages arriving, then the form fades up.

## Media rules

Every photo and video comes from Abi's own `assets` folder. Do not use stock images. The only graphics drawn in code are the folders and icons.

**Videos: click to play only**

- No video autoplays, on scroll or on load. Each one shows its poster frame (first frame, or a matching image) with a clear play button: a 68px blue (#0066FF, 85% opacity) circle, white border and white triangle, plus `cursor: pointer` and a hover scale of 1.08.
- Clicking plays the video in place inside its phone frame, with sound and native controls. Starting one video pauses any other that is playing.
- Use `<video preload="metadata" playsinline poster="...">`. Convert .mov files to .mp4 (H.264) and also make a .webm if file size allows.
- Each play button needs an `aria-label`, for example "Play Soundpeats video 1".

**Images**

- Convert to WebP or AVIF at 2× display size, with `loading="lazy"` on everything below the hero. Background photos are about 2400px wide.
- Every image gets meaningful `alt` text. Decorative ones get `alt=""`.

**Media slots.** Match these to Abi's file names. If a name is unclear, ask.

| Section | Slot | File in `assets/` |
| --- | --- | --- |
| Hero | Photos 01, 02, 03, 04, 05 | `tech-pic-5.png`, `services-page-carousel2.png`, `tech-pic-4.png`, `tech-pic2.png`, `cyber-deck-thumbnail-hero.png` |
| About | Background, profile, red-top photo, dog photo | `about-me-background.png`, `about-me-profile-pic.png`, `about-me-1st-pic.jpg`, `about-me-2nd-pic.png` |
| Audience | Background; 3 photos in the folder | `audience-overview-background.JPG`; `tech-pic-3.png`, `services page.png`, `tech-pic.png` |
| Soundpeats | Phone video (poster image) | `soundpeats-video.mov` (poster `soundpeats-thumbnail.png`) |
| Codédex | Main phone video; tiles Talking-Head, Short-Form, 2 × Carousel | `codedex-main-video.mp4`; `codedex-talkinghead.mp4`, `codedex-shortform-video.mp4`, `codedex-carousel-1.png`, `codedex-carousel-2.png` |
| Jobright | Phone video | `jobright-ai-video.mp4` |
| Metrics | Background | `metrics-performance background.png` |
| Services | Reel card; Carousel card; UGC card; background | `soundpeats-thumbnail.png` + `services page.png`; `services-page-carousel-1.png` + `services-page-carousel2.png`; `tech-pic-4.png` + `tech-pic.png`; services-background.JPG (ocean) |
| Contact | Photos | `me-pic.jpg`, `about-me-1st-pic.jpg` |

Rename files on copy to lowercase with no spaces, for example `services-page.png`. Four of the videos are HEVC and up to 4K (up to 256 MB), and many browsers can't play HEVC. Re-encode every video with ffmpeg to H.264 MP4 at 720px wide, CRF about 26, AAC audio, and `+faststart`. Save each poster as a JPG from its first frame.

## Contact form (Netlify Forms)

The form uses Netlify Forms, so it needs no server. Netlify stores each submission and emails it to Abi.

**Fields** (in this order, two columns on desktop and one on mobile):

| Field | Name | Type | Required |
| --- | --- | --- | --- |
| Name | `name` | text | Yes |
| Email | `email` | email | Yes |
| Brand | `brand` | text | No |
| Budget (optional) | `budget` | text | No |
| Message | `message` | textarea, 5 rows | Yes |

**Build steps for Claude Code**

1. Because React renders the form, add a hidden static copy to `index.html` so Netlify detects it at deploy: `<form name="contact" netlify netlify-honeypot="bot-field" hidden>` with inputs `name`, `email`, `brand`, `budget`, `message`.
2. In the React form, include `<input type="hidden" name="form-name" value="contact" />` and a hidden honeypot field `bot-field`.
3. On submit, `preventDefault`, then `fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(formData).toString() })`.
4. Show inline states: a disabled "Sending…" button while posting. On success, replace the form with "Thanks! Your message is on its way. I’ll get back to you soon." On error, show "Something went wrong. Please email devanddesigns.collabs@gmail.com."
5. Style: white card with 18px radius. Inputs have a 1.5px #B8D4FF border, 14px radius and Space Mono text, with a #0066FF focus ring. The submit button is a blue pill reading "Send message" with an up-arrow icon.

**After deploying (Abi does this once in Netlify):** open the site in Netlify, then go to Forms and enable form detection if asked. Next go to Site configuration → Notifications → Emails and webhooks → Form submission notifications, and add devanddesigns.collabs@gmail.com. Then send a test message from the live site.

## Responsive, accessibility and done checklist

On desktop, the site should match the Canva layout at 1366px wide. On phones, it should still work cleanly at 375px.

- **Breakpoints:** 1366 desktop, 1024 tablet, 375 to 430 phone. On phones, side-by-side layouts stack. Hero photos and folders shrink and move toward the edges so they never cover the title. Brand titles scale with `clamp()`.
- **Accessibility:** use real `<button>` and `<a>` elements. Give icon-only buttons an `aria-label`. Every input gets a visible `<label>`. Keep a visible focus ring. Text contrast must be at least 4.5:1, so put a soft dark overlay behind white text on photos where needed.
- **Performance:** Lighthouse scores of 90+ for Performance and Accessibility on mobile. Lazy-load media below the hero. Do not load any video until it is clicked.

**Done when**

- [ ] All 10 sections are present, in order, with the exact copy from this brief
- [ ] Handjet, Space Mono and Inter load, and the colors match the token table
- [ ] The hero folders slide in on load, and every scroll animation runs in the order listed
- [ ] The brand header shows once, and its menu scrolls to Soundpeats, Codédex and Jobright
- [ ] No video autoplays, and every video plays on click with a visible play button
- [ ] Metrics notifications appear one by one and turn opaque on hover
- [ ] Directions, Call, Saved and Share all scroll to Contact
- [ ] The contact form submits through Netlify Forms and shows a thank-you message
- [ ] The Instagram link and email link work
- [ ] `npm run build` passes, and the site looks right at 1366px and 375px
