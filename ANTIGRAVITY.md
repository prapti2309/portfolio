# ANTIGRAVITY MASTER BUILD BRIEF — PRAPTI GANDHI PORTFOLIO

> **Objective:** Build a polished, production-quality, responsive personal portfolio website for Prapti Gandhi. Use this document as the single implementation brief. Work from the supplied resume and the two verified public GitHub repositories linked below. Inspect the repositories before writing project claims or designing project case studies.

---

## 1. Operating instructions

You are working as a senior product designer, frontend engineer, and portfolio art director.

1. Inspect the existing workspace before changing anything. If it already contains a project, preserve useful work and avoid overwriting unrelated files.
2. Read this entire Markdown file before implementation.
3. Run `node scripts/fetch-portfolio-assets.mjs` to download the verified public portfolio assets listed below. If the script is not in the workspace, create it exactly as specified in Section 10 and run it.
4. Clone or inspect the public project repositories in read-only fashion. Do not push changes to Prapti's repositories.
5. Build the portfolio in the current workspace. Do not modify the source projects.
6. Do not stop after generating a plan or static mockup. Implement the working website, run it, test it, and fix issues.
7. If a factual detail is missing, do not invent it. Use a discreet placeholder in the code/content or omit that detail.
8. Before finalising, provide a concise implementation report: stack used, sections completed, assets downloaded, tests/build run, and any facts that still need Prapti's confirmation.

## 2. Portfolio identity and positioning

**Name:** Prapti Gandhi  
**Primary headline:** Aspiring AI/ML Engineer · Software Developer · Technology Enthusiast  
**Location wording:** Mira Road, Mumbai, India  
**Academic status:** Third year  
**Degree:** B.Tech in Computer Science and Engineering (Artificial Intelligence & Machine Learning)  
**Expected graduation:** 2028  
**CGPA:** 7.29

### Brand positioning

Present Prapti as a curious, thoughtful computer science student who enjoys building software experiences and exploring AI/ML. The portfolio should communicate capability through real projects, implementation detail, and visual evidence—not exaggerated adjectives or invented metrics.

### Suggested hero copy

**Eyebrow:** COMPUTER SCIENCE · AI/ML · SOFTWARE DEVELOPMENT

# Building thoughtful technology, one idea at a time.

I'm Prapti Gandhi, a Computer Science and Engineering student specialising in Artificial Intelligence and Machine Learning. I enjoy exploring ideas across software development and AI, then turning them into practical digital experiences.

**Primary CTA:** Explore my work  
**Secondary CTA:** Get in touch

Keep the copy human, confident, and concise. Avoid generic claims such as “visionary,” “world-class,” “industry-leading,” or “10x developer.”

## 3. Verified source material

### Resume

Use the uploaded `updated_resume_v2.pdf` as the source for education, skills, certification, hackathons, and resume-listed projects.

### GitHub identity

The resume links to `https://github.com/prapti2309`. The public GitHub repositories below use the same owner account and are the verified project sources for this brief.

- GitHub profile: https://github.com/prapti2309
- Public account avatar: https://avatars.githubusercontent.com/u/291543110?v=4

### Project repositories

**PartyHub**
- Repository: https://github.com/prapti2309/partyhub
- Repository README: https://github.com/prapti2309/partyhub/blob/main/README.md
- Frontend package: https://github.com/prapti2309/partyhub/blob/main/client/package.json
- Verified repo structure includes `client/` and `server/`.
- The backend README documents Node.js 20, TypeScript 5, Express 4, Socket.IO 4, PostgreSQL 16, Prisma ORM, Redis 7, Bull queues, JWT/Passport authentication, AWS S3/CloudFront, Prometheus/Grafana, Winston/Loki, Jest/Supertest, and Docker.
- The frontend package documents Next.js 16, React 19, TypeScript, Socket.IO client, TanStack Query, Zustand, React Hook Form, Zod, Framer Motion, Tailwind CSS 4, and Lucide React.
- The README describes real-time synchronized video watching, room management, chat, voice/WebRTC, playback controls, friends, notifications, and moderation/admin APIs.
- The `client/public` folder currently contains only standard Next/Vercel SVG assets; do not present these as product screenshots.
- **No verified PartyHub UI screenshot was found in the inspected public asset folders.** Run the app and capture genuine screenshots only if dependencies/environment allow. Otherwise show a tasteful project title treatment and a “Preview coming soon” placeholder—never fabricate product UI.

**Solace+**
- Repository: https://github.com/prapti2309/solace-plus
- Repository README: https://github.com/prapti2309/solace-plus/blob/main/README.md
- Web package: https://github.com/prapti2309/solace-plus/blob/main/web/package.json
- Verified repository contains Android/Kotlin/Jetpack Compose code and a Vite/React web implementation.
- The repository README describes a personal emotional-wellbeing and reflection companion with mood check-ins, a private journal, an AI companion using Google Gemini, adaptive offline reflections, personalised themes, and regulation activities.
- The README also describes privacy-conscious local storage and user-controlled memory saving.
- The web package documents React 19, Vite 8, TypeScript, and Lucide React.
- Android implementation documentation describes Kotlin, Jetpack Compose, Material 3, Room/SQLite, and Gemini API integration.
- Use careful language: this is a wellbeing/reflection product, not a medical device or a substitute for professional care. Do not make clinical or treatment claims.

## 4. Website experience and art direction

Create a distinctive editorial-tech portfolio, not a generic AI-generated developer template.

### Visual direction

- Premium editorial layout with a warm off-white or very light neutral canvas, deep ink typography, and one restrained accent colour.
- Use strong typography, generous spacing, asymmetrical but balanced grids, fine dividers, and carefully composed project imagery.
- Use subtle depth and motion only where it improves clarity.
- Avoid excessive gradients, glowing blobs, glassmorphism everywhere, neon cyberpunk styling, generic floating code snippets, and random decorative icons.
- Do not use a template-like “Hello World” hero.
- Make the portfolio feel personal, calm, intelligent, and crafted.

### Typography

Choose a refined display face paired with a highly legible sans-serif. Use local or reliably loaded fonts with sensible fallbacks. Maintain a clear scale for display headings, section headings, body copy, labels, and metadata.

### Motion

- Use subtle entrance transitions and restrained hover states.
- Project cards may have a gentle image reveal or small directional movement.
- Keep animations short and purposeful.
- Respect `prefers-reduced-motion`.
- Avoid scroll hijacking, excessive parallax, and animation that interferes with reading.

### Responsive design

Design desktop, tablet, and mobile intentionally. Do not simply shrink desktop layouts:
- Mobile hero should retain hierarchy and comfortable line lengths.
- Project cards should stack cleanly and keep media readable.
- Navigation should be touch-friendly.
- Avoid horizontal overflow.
- Maintain accessible contrast and visible focus states.

## 5. Site architecture and sections

Build a single-page portfolio with clear navigation and anchors. Use these sections in this order:

### A. Navigation
- Wordmark: `PRAPTI GANDHI`
- Links: About, Work, Skills, Journey, Contact
- A small “Let’s connect” CTA
- Mobile menu with keyboard support and proper ARIA labels

### B. Hero
Use the approved profile portrait in `assets/profile/prapti-resume-portrait.jpg` as the initial portrait asset. The image is cropped from the photo included in the supplied resume. Do not retouch or alter her identity. If the crop looks poor, keep it as a simple portrait rather than inventing a new face.

Use the hero copy in Section 2. Include a clear CTA to the projects section and a contact CTA.

### C. About
Use this copy as a starting point:

“I'm Prapti Gandhi, a Computer Science and Engineering student specialising in Artificial Intelligence and Machine Learning. I'm interested in the space where thoughtful software, emerging technology, and practical problem-solving meet. Through projects like PartyHub and Solace+, I'm exploring how to turn ideas into useful digital experiences while continuing to strengthen my technical foundation.”

Do not invent childhood stories, personal motivations, or career ambitions not present in the source material.

### D. Featured work
Create two substantial case-study cards. Projects must feel like the centrepiece of the site.

#### Project 01 — PartyHub
**Category:** Full-stack web development · Real-time systems  
**Short description:** A watch-party and social streaming platform designed to bring people together around synchronised video, live conversation, and shared viewing sessions.

**Highlights supported by repository documentation:**
- Real-time room and playback synchronisation using Socket.IO.
- Room creation, joining, leaving, and moderation flows.
- Live chat and message interactions.
- Voice participation and WebRTC signalling flows.
- Backend architecture documented around PostgreSQL/Prisma and Redis.
- Frontend built with Next.js and React.

**Technology tags:** Next.js, React, TypeScript, Node.js, Express, Socket.IO, PostgreSQL, Prisma, Redis, Docker.

**Links:**
- View source: https://github.com/prapti2309/partyhub

Do not claim all planned features are deployed or production-used. Phrase advanced capabilities as “repository documentation describes” unless verified in a running build.

**Media:** No genuine project UI screenshot was located in the inspected public asset folders. Try running the client and capture the real interface. If the app cannot be run, use a typographic project cover—not a fabricated screenshot.

#### Project 02 — Solace+
**Category:** AI-assisted wellbeing · Mobile and web application  
**Short description:** A gentle emotional reflection companion designed around mood check-ins, personal journaling, adaptive supportive dialogue, and calming activities.

**Highlights supported by repository documentation:**
- Mood check-ins across a defined set of emotional states.
- Personal journal and reflection prompts.
- Gemini-powered conversational companion when configured.
- Offline adaptive reflection experience.
- User-controlled local memory-saving choice.
- Guided breathing, grounding, and self-compassion activities.
- Repository contains a native Android implementation and a separate React/Vite web implementation.

**Technology tags:** Kotlin, Jetpack Compose, React, Vite, TypeScript, Room/SQLite, Google Gemini API.

**Links:**
- View source: https://github.com/prapti2309/solace-plus

**Media:** Use the genuine downloaded images from `assets/projects/solace-plus/`. Prioritise the real screenshots:
- `solace-screen-1.png`
- `solace-screen-2.png`
- `solace-screen-3.png`
- `solace-overview.png`
- `solace-regulation.png`
- `solace-onboarding.png`
- `solace-home.png`
- `solace-companion.png`
- `solace-mood-checkin.png`

Use these images as actual project evidence. Do not label a report diagram as a product screenshot. The `solace-overview.png` file is a mockup and must be labelled as a mockup if used.

### E. Technical skills
Organise skills into compact groups; avoid fake proficiency bars or percentages.

**Programming:** Python, Java, C++, JavaScript, TypeScript  
**Frameworks and runtimes:** React.js, Next.js, Node.js, Express.js  
**AI/ML:** Scikit-learn, TensorFlow, PyTorch  
**Databases:** PostgreSQL, MySQL, MongoDB  
**Tools:** Git, GitHub, VS Code, Figma, Docker, Vercel

Present these as skills listed in the resume, not as independently verified expert-level proficiency.

### F. Areas of exposure
Machine Learning · Web Development · Cloud Computing · Data Engineering · Big Data Systems · UI/UX Design Basics

### G. Education
**B.Tech — Computer Science and Engineering (Artificial Intelligence & Machine Learning)**  
Third Year · Expected 2028 · CGPA 7.29

The resume names “SVKM’s Shri Bhagubhai Mafatlal Polytechnic and College of Engineering.” Preserve this exact wording for now, but flag it for confirmation before publication because the relationship between the degree and institution wording may need clarification.

### H. Certification
**IBM Introduction to Cloud Computing — Coursera (2026)**

Do not add a certificate ID or credential URL unless supplied.

### I. Hackathons and achievements
- MonArcade — Hackathon (2026)
- 3+ college-level hackathons — Project Showcase / Innovation Track

No placements or awards are specified. Do not imply that she won these events.

### J. Contact
- Email: `praptigandhi12@gmail.com`
- GitHub: https://github.com/prapti2309
- LinkedIn: https://www.linkedin.com/in/prapti-gandhi

Use mailto and external links. Open external links safely in a new tab where appropriate.

**Privacy:** Do not publish the phone number or date of birth from the resume. Do not display a precise home address. “Mumbai, India” is sufficient for the public site.

## 6. Content integrity and safety rules

These are mandatory:
- Never invent work experience, internships, freelance clients, awards, event placements, testimonials, user counts, downloads, revenue, impact metrics, or project outcomes.
- Do not scrape unrelated people with the same name from LinkedIn or other sites.
- The resume LinkedIn URL is the only supplied LinkedIn identity. Link to it, but do not enrich the portfolio with search results for similarly named people.
- Do not use stock photos as if they depict Prapti or her products.
- Do not use AI-generated app screenshots or fabricated dashboards.
- Do not expose the phone number, date of birth, secrets, API keys, environment files, or credentials.
- Do not copy sample development credentials from repository documentation into the portfolio.
- For Solace+, use empathetic, non-clinical language. No diagnosis, treatment, or cure claims.
- Do not silently “correct” academic or resume facts. Flag uncertainties.

## 7. Technical implementation requirements

Use the existing workspace stack if one is already established and healthy. Otherwise prefer:
- React + TypeScript
- Vite
- Tailwind CSS (or a clean CSS architecture if Tailwind is unavailable)
- Framer Motion only if it is already installed or can be added cleanly
- Lucide icons if needed

Implementation quality:
- Semantic HTML and accessible landmarks.
- SEO title and description.
- Open Graph metadata and social preview.
- Favicon using a simple typographic monogram or approved Solace/PartyHub assets only if appropriate; do not use project logos as Prapti's personal brand mark.
- Optimised responsive images with explicit dimensions and lazy loading below the fold.
- Functional navigation, CTA links, and mobile menu.
- Contact email link; do not create a fake contact form backend.
- No dead buttons or placeholder links.
- Add a custom 404 page only if the routing setup needs it.
- Ensure build and lint checks pass.

## 8. Asset layout

Create/maintain:

```text
public/
  images/
    profile/
      prapti-portrait.jpg
    projects/
      partyhub/
        (genuine screenshots captured from the running app, if possible)
      solace-plus/
        solace-screen-1.png
        solace-screen-2.png
        solace-screen-3.png
        solace-overview.png
        solace-regulation.png
        solace-onboarding.png
        solace-home.png
        solace-companion.png
        solace-mood-checkin.png
```

Copy `assets/profile/prapti-resume-portrait.jpg` to `public/images/profile/prapti-portrait.jpg`.

Run the downloader script to populate the Solace+ image folder. Keep filenames stable. If an asset URL fails, report it; do not silently replace it with an unrelated image.

## 9. Suggested visual composition

- Hero: large editorial headline, short introduction, portrait crop, two clear actions.
- About: concise text and a small set of factual academic/interest details.
- Work: two large project feature panels with real media, concise descriptions, tags, and source links.
- Skills: tidy grouped grid, no percentage meters.
- Journey: education, certification, and hackathons in a compact timeline.
- Contact: clear invitation to connect with email, GitHub, and LinkedIn.

The visual identity should be recognisable and coherent from hero through footer. Use one consistent grid and spacing system.

## 10. Asset downloader script

Create `scripts/fetch-portfolio-assets.mjs` and run it with Node.js. It downloads the public GitHub avatar and the real Solace+ images from the verified repository. It does not scrape LinkedIn and does not download assets from unrelated people.

```js
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const targets = [
  {
    url: "https://avatars.githubusercontent.com/u/291543110?v=4",
    file: "assets/profile/github-avatar.jpg"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/Screenshot_2026-11-04_at_2.37.40_PM_2e00033b.png",
    file: "assets/projects/solace-plus/solace-screen-1.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/Screenshot_2026-11-04_at_2.38.10_PM_d77414dc.png",
    file: "assets/projects/solace-plus/solace-screen-2.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/Screenshot_2026-11-04_at_2.38.39_PM_b9f43a6f.png",
    file: "assets/projects/solace-plus/solace-screen-3.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/app_overview_mockup.png",
    file: "assets/projects/solace-plus/solace-overview.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_1_regulation.png",
    file: "assets/projects/solace-plus/solace-regulation.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_2_onboarding.png",
    file: "assets/projects/solace-plus/solace-onboarding.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_3_home_sanctuary.png",
    file: "assets/projects/solace-plus/solace-home.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_4_companion.png",
    file: "assets/projects/solace-plus/solace-companion.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_x_mood_checkin.png",
    file: "assets/projects/solace-plus/solace-mood-checkin.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/web/public/ic_solace_logo.png",
    file: "assets/projects/solace-plus/solace-logo.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/web/public/img_sanctuary_dawn.jpg",
    file: "assets/projects/solace-plus/solace-sanctuary-dawn.jpg"
  }
];

for (const item of targets) {
  const destination = path.join(root, item.file);
  await mkdir(path.dirname(destination), { recursive: true });

  try {
    const response = await fetch(item.url, {
      headers: { "User-Agent": "Prapti-Gandhi-Portfolio-Asset-Setup" }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!bytes.length) throw new Error("Empty response");
    await writeFile(destination, bytes);
    console.log(`Downloaded ${item.file} (${bytes.length} bytes)`);
  } catch (error) {
    console.warn(`Could not download ${item.file}: ${error.message}`);
  }
}
```

After downloading, inspect every image. The screenshot files are product visuals; `solace-overview.png` is explicitly a mockup; the logo and sanctuary background are branding assets. Use them with accurate labels.

## 11. Final QA checklist

Before reporting completion:
- [ ] All sections render correctly on desktop, tablet, and mobile.
- [ ] Portrait displays correctly and is not distorted.
- [ ] Project screenshots are genuine and accurately labelled.
- [ ] PartyHub is not shown with fabricated screenshots.
- [ ] All links point to the supplied profiles or verified repositories.
- [ ] No phone number, date of birth, or precise home address is exposed.
- [ ] No invented work experience, metrics, awards, or testimonials appear.
- [ ] Keyboard navigation and focus states work.
- [ ] Reduced-motion preference is respected.
- [ ] No horizontal overflow at mobile widths.
- [ ] Images have useful alt text.
- [ ] SEO metadata is present.
- [ ] Production build succeeds.
- [ ] Any missing details are listed for Prapti to confirm.

## 12. Facts to confirm with Prapti before public launch

1. Confirm the exact official college/institution name and degree wording.
2. Confirm whether the LinkedIn URL in the resume is correct and publicly accessible.
3. Confirm whether the GitHub avatar should be used, or use the portrait extracted from the resume.
4. Confirm whether the Solace+ and PartyHub projects are both ready to be publicly showcased.
5. Supply or approve genuine PartyHub screenshots and any live demo URLs.
6. Confirm whether any internship, experience, leadership, or additional project should be added.

**Definition of done:** A complete, polished, responsive portfolio website built and tested in the workspace, with verified project content and real available assets—not merely a design concept or a generated landing-page mockup.
