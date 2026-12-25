# Rohan Singh

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-built--by--rohan.vercel.app-blue?style=for-the-badge&logo=vercel)](https://built-by-rohan.vercel.app/)

**Computer Science @ UC Irvine | Class of 2027 | Full-Stack Engineer & Product Designer**

> *From product vision to computer vision.*

---

## 🚀 About Me
I **own products end to end**, from drafting spec docs and testing prototypes to iOS, Android, and Web releases. Algorithmic design and problem solving is a strong suit of mine, fueling the efficient backends behind my builds. My technical foundation draws on four years in AI, senior CS coursework, projects for department faculty, and two computer vision publications.

- **Degree**: B.S. Computer Science, Specialization in Intelligent Systems (expected June 2027)
- **GPA**: 3.93
- **Next**: Applying to M.S. programs in AI & Computer Science for Fall 2027; open to SWE/ML internships for Summer 2027.
- **Focus**: Mobile & full-stack product, grounded LLM features, real-time CV pipelines.
- **Research**: Undergraduate researcher in computer vision & computational geometry at UC Irvine, advised by Prof. Gopi Meenakshisundaram.

## 🛠️ Technical Arsenal

| Category | Skills |
|----------|--------|
| **Languages** | Python, Dart, TypeScript, C++, Java, Kotlin, SQL, C# |
| **AI & Vision** | PyTorch, NumPy, YOLOv8, OpenCV, Computational Geometry, RAG, Embeddings, Gemini, Gemma, LangGraph, DINOv2, Faiss, ElevenLabs, Speech-to-Text |
| **Engineering** | Flutter, Next.js, Firebase, Cloud Functions, Docker, AWS, GCP, FastAPI, PostgreSQL, MongoDB |
| **Product & Design** | Human-Computer Interaction, Figma, Prototyping, User Personas, Usability Testing, Product Specs |

## 🏆 Featured Projects

### [Behavioral Interview Coach](https://behavioral-interview-coach.vercel.app/) · [sample report](https://behavioral-interview-coach.vercel.app/demo)
*(Python, FastAPI, Imentiv API, Next.js, PostgreSQL, Docker, AWS S3, Gemini)*  
Practice behavioral answers on camera and see how you actually came across: four delivery scores, a transcript lined up with your voice's tone, and a STAR review of what you said. A multimodal pipeline fuses face, voice, and transcript signals into confidence, clarity, resilience, and engagement scores. Gemini writes résumé-tailored questions, which a mock-interview mode asks back to back, and reviews each answer's STAR structure, with every quote it shows checked against the transcript.

### [SikhAI](https://sikhai.vercel.app/) · [source](https://github.com/rohan1234usa/sikh-ai)
*(Next.js, TypeScript, Gemini, Firebase, Tailwind)*  
Ask about Sikh teachings and see the Gurbani each answer quotes checked against the source, alongside a Punjabi ↔ English translator by text or voice, Punjabi lessons, Shabad search, the daily Hukamnama, and a seva board. The chat can answer through any of ten Guru lenses, in five response styles and three languages; after each reply, up to six quoted Gurbani lines are looked up and matched word for word, and a changed word or a wrong Ang is flagged. Shabad search finds a shabad from any of its lines, typed in Gurmukhi or English letters, across all 1,430 Angs.

### [Dissonance AI](https://dissonance.imentiv.ai/) · [methodology](https://dissonance.imentiv.ai/methodology)
*(TypeScript, React, Node.js, Claude, Imentiv API, Playwright)*  
An analysis tool that supports investigators reviewing recorded interviews: it marks the moments where face, voice, words, and speech timing move away from a person's own baseline, and points the reviewer to what was being said. It is not a lie detector. A flag's strength is the number of independent channels that agree, never a probability, and every flag is a prompt for a named reviewer who makes the decision. The live demo runs on synthetic sample interviews. Imentiv AI · 2026 · designed and built.

### [PitchSense](https://pitch-coach.imentiv.ai/) · [methodology](https://pitch-coach.imentiv.ai/methodology)
*(Python, FastAPI, Next.js, TypeScript, PostgreSQL, AWS S3, Docker, Imentiv API)*  
Imentiv's sales-call analysis platform, with three views of one call: Pitch Coach shows a rep how their delivery came across, Reaction follows how a listener took it moment by moment, and Full Call shows where the two moved together. I architected the FastAPI pipeline behind all three, where a scope flag turns one analysis into each product, and built the delivery layer: six measures, with tone, energy, and steadiness read against the speaker's own baseline. Every score counts only what was observed and carries a likely range, and every coaching risk cites a measured value. Imentiv AI · 2026 · lead engineer.

### Now building
- **Merge Campus** *(Flutter, Dart, Firebase, Cloud Functions, Gemini, Google Maps)* — where plans with friends come together: a social platform built around doing things in real life, covering the logistics that usually stall an outing — timings, carpools and peer-to-peer rides, bring lists, and the expenses that come with them. I originated the product and, as one of two engineers, lead its system design and built its core pipelines: the Gemini place recommender, receipt scanning into bill splits, the timeline solver, route optimization for carpools, and detour-based matching for peer-to-peer rides. Launching at UC Irvine; pre-launch, so links land here once it's public.
- **SceneSense** *(Python, Imentiv API, Speech-to-Text, Embeddings)* — an AI scene partner for actors: it scores a take against the script's own emotional arc and separates an improvised line from a forgotten one. Imentiv AI · 2026, in development.
- **Clarity** *(Python, FastAPI, Next.js, LangGraph, Gemma, ElevenLabs, MongoDB, Imentiv API)* — a live AI conversation partner that reads face, voice, and words together, with a streamed peer voice over WebSocket. LA Hacks 2026 team build; I led architecture and the analysis pipelines. Hardening for launch.

### Android Development
- **[Hue Christmas](https://play.google.com/store/apps/details?id=com.asterbyte.huelightshow&hl=en)** *(Kotlin, Jetpack Compose)* — turns Philips Hue lights into holiday light shows. 1K+ downloads on Google Play.
- **[Pitch Prime](https://play.google.com/store/apps/details?id=com.sursadhak.pitchprime&hl=en_US)** *(Java, Android SDK)* — musician's toolkit (real-time tuner, metronome, sound-to-sheet-music transcription), rebuilt from the ground up and localized from Spanish to English.

## 📬 Connect
- [LinkedIn](https://linkedin.com/in/rohan123)
- [Email](mailto:rohans9@uci.edu)
- [GitHub](https://github.com/rohan1234usa)

---

## 🧰 Working on this site

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion · Lenis. Text uses the system font stack (SF Pro / Segoe UI / Roboto), so there are no web fonts to load.

```bash
npm install
npm run dev   # http://localhost:3000
```

The contact form sends mail through Gmail SMTP — copy `.env.example` to `.env.local` and fill in `GMAIL_USER` and `GMAIL_APP_PASSWORD` (a Google App Password).

**Where things live**

| To change… | Edit |
|---|---|
| Hero headline and intro | `components/Hero.tsx` — the headline is repeated as this README's tagline and as `TAGLINE_LINES` in `app/opengraph-image.tsx`, and the intro (minus its first sentence) as **About Me** above, so change them together. On phones the headline's size follows the screen width so "From product vision" fits one line at 320px; if its words change, re-check that with the numbers in the comment above the `<h1>` |
| The hero's `now.ts` focus list | The `segments` passed to `TypingCode` in `components/Hero.tsx`. The box sizes itself to the finished text, so lines can be added or removed freely. Keep each line no longer than the longest one now (31 characters, counting the indent, quotes and comma), or it runs past the card on a 320px phone |
| Project copy, links, and tech chips | `FEATURED` / `BUILDING_LEAD` / `BUILDING` / `SHIPPED` in `components/Projects.tsx`. A featured card's buttons are "Live site" (from `frame`), an optional `sample` (`{ label, url }`, a public page that needs no sign-in, such as the Coach's sample report or PitchSense's Methodology page) and an optional `source`. Leave `source` out while a repo is private: it 404s for visitors. The Coach's is left out for now, so add it back here and on the card once that repo is public |
| A project still being built | Add a `BuildingProject` to `BUILDING` (its interface documents each field) — it renders in the "Now building" band with signal art instead of a screenshot. Launching it means moving it into `FEATURED` with a `frame`; the full checklist is the comment above `BUILDING` |
| The project leading the "Now building" band | `BUILDING_LEAD` — a 0-or-1 array of `FeaturedProject`, so it renders with real art and keeps `prelaunch` while sharing the band rows' column grid. Empty the array to drop the lead; the band self-removes once `BUILDING` is also empty |
| "Now building" signal art | `components/BuildingVisuals.tsx` — one motif per project, shown until there's a real capture. Delete a project's motif and its `BuildingVisualKind` when it launches: an unused motif still compiles |
| Work history | `EXPERIENCE` in `components/Experience.tsx` — array order is display order; `url` is optional; a point can be `{ lead, text }` to set a stage label in a heavier weight ahead of the bullet's text (the renderer adds the colon), as Merge's are |
| A bullet with a lead, on a project card or a job | `Highlight` in `components/Highlight.tsx` — the shared type, key and renderer, so the lead's style cannot drift between Projects and Experience |
| Research and publications | `components/Research.tsx` — `CURRENT` is research still under way, shown under a "Current" label above the papers. The UC Irvine lab's place, date, advisor and links live once in `UCI_LAB` in `lib/research.ts`, shared by the card and the lab's `EXPERIENCE` entry. While the lab's work is unpublished, both name the field and role only; add specifics once the lab clears them. The empty `#publications` anchor keeps old links to the section working. `PUBLICATIONS` holds the papers: `authors` are written as on the résumé, and any name in `SELF` is set in bold; an optional `note` adds a smaller line under the venue, such as a later republication |
| Degree, GPA, honors, and coursework | `components/Education.tsx` — each school is a `SchoolCard`: a header (`SchoolHeader`) plus a bar that opens a panel. The UCI card holds the school, degree, specialization line, dates, GPA and honor pills, plus two `PillLink`s (the transcript, and the Google Cloud badge on Credly), and its panel is `COURSE_GROUPS` (area → course code + name, in display order); the Monta Vista card has the AP Scholar pill, and its panel is `AP_GROUPS` (subject → course + score). The bars' counts and teasers derive from those arrays. An honor goes on the card of the school it came from; a separate Awards section is worth adding only once two or three belong to no school, such as a hackathon win or a research grant. Study that hasn't started sits above them as the dashed "Up next" card: `NEXT_STUDY`, rendered by `PlannedCard` with the same header and no panel |
| Project screenshots | `public/images/projects/*.webp` — 1920×1080 dark-mode captures of each live site's hero. To retake one: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir="$(mktemp -d)" --hide-scrollbars --force-dark-mode --blink-settings=preferredColorScheme=0 --window-size=1920,1080 --force-device-scale-factor=1 --virtual-time-budget=10000 --screenshot=shot.png <url>`, then `cwebp -q 82 -m 6 shot.png -o public/images/projects/<slug>.webp`. The time budget lets web fonts and entrance animations finish; check the PNG before converting. Dissonance AI loads its sessions from browser storage after virtual time ends, so this recipe captures only its loading spinner: take that one through the DevTools protocol (`Page.captureScreenshot`) once the session list has rendered |
| What fills a project's frame | `frame` on a `FEATURED` or `BUILDING_LEAD` entry — `{ kind: "site", url, shot }` for a browser-framed capture, `{ kind: "mark", src }` for a square app icon (`public/images/projects/*.png`) |
| "Coming soon" state on a project | `prelaunch: { label, pill }` on a `FEATURED` or `BUILDING_LEAD` entry — `pill` is the store pill, and `label` drives the eyebrow dot on `FEATURED` rows only (the band lead hides it). On launch day swap `frame` to `kind: "site"`, delete `prelaunch`, move the object into `FEATURED`, and finish with steps 3–4 of the checklist above `BUILDING` |
| The Skills cards | `SKILLS` in `components/Skills.tsx` — one list per card, in display order. **Technical Arsenal** above is a shorter copy of the same four groups, so change them together |
| A new tech or skill chip's logo | `TECH` in `components/TechIcon.tsx` — unlisted names fall back to a generic glyph |
| "Open to internships" status (hero, mobile menu, contact) and the MS applications line | `components/Availability.tsx` — the badge shows `AVAILABILITY` with `MS_PLAN` under it. `MS_PLAN` is the short form of the Education section's "Up next" card (`NEXT_STUDY` in `components/Education.tsx`), and About Me's **Next** bullet above and the Overleaf résumé say it too, so keep all four in step |
| GitHub, LinkedIn, email, résumé, and transcript links | `lib/links.ts` |
| The résumé PDF those links open | `public/resume.pdf` — an export of the Overleaf source, which stays the source of truth. Replace the file under the same name: the Resume links in the hero, navbar menu, footer, and contact section all point at `LINKS.resume` (`/resume.pdf`) |
| The transcript PDF on the UCI card | `public/transcript.pdf` — UCI's unofficial transcript without the student ID. **Never commit UCI's own export, even on a branch:** this repo is public, and the export prints the ID on every page. When a new quarter posts, save the export from Chrome outside this repo and run `python3 scripts/redact_transcript.py "<export>.pdf"` (it needs `pypdf`). It deletes the ID, then writes the file only if no trace of the ID is left and nothing else changed. Then check that the GPA (hero, stats strip, Education, About Me) and "All Quarters" still hold, and add the quarter's new courses to `COURSE_GROUPS`. `next.config.ts` asks search engines not to list the PDF |
| Link-preview image and favicon | `app/opengraph-image.tsx`, `app/icon.tsx`, `app/apple-icon.tsx` |
| Page title, description, and canonical URL | `metadata` in `app/layout.tsx` |
| A script, image, font, or embed from another host | `CSP` in `next.config.ts` — the browser blocks anything from a host the policy doesn't list, so add it there first. Links to other sites need nothing |
| Contact form limits and the email rule | `lib/contact.ts`, shared by `components/ContactForm.tsx` and `app/api/contact/route.ts`. The route also allows each visitor 5 attempts an hour, counted separately on each server instance |
| Scrolling: smooth scroll, the footer's "Back to top", and the navbar name's jump home | `components/SmoothScrollProvider.tsx` — Lenis, plus `scrollToTop`, which glides, or snaps with `{ immediate: true }`. The name runs `goHome` in `components/Navbar.tsx`: it jumps to the top, clears any `#section` from the URL and fires `HOME_EVENT`, on which `components/Hero.tsx` replays its entrance by remounting its content, so keep anything that should replay inside that keyed container |
| Section links in the navbar, mobile menu, and section rail | `SECTIONS` in `lib/sections.ts`, one list for all three. Keep it in the order of `app/page.tsx`: each `id` is its section's anchor, so a new section needs an entry here too. With six links the navbar has about 16px to spare at 768px, so a seventh needs room made there first |
