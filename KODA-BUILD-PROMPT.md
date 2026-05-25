# Koda Web Solutions — Full Site Build Prompt
# Paste this into Claude Code after it has read CLAUDE.md

---

## INSTRUCTION

Enter PLAN MODE first. Present a full section-by-section plan with component breakdown, animation strategy, and design decisions before writing any code. Wait for approval before executing.

---

## PROJECT BRIEF

**Client:** Koda Web Solutions
**Type:** Agency website (this is our own brand)
**Tagline:** "Built Beautiful. Engineered to Perform."
**Positioning:** Premium web design and development agency. We build websites that solve real business problems — not just cosmetic work. Every site we build has a purpose.
**Tone:** White-collar professional. Confident. Direct. Premium without being cold.

---

## STACK

- React 19 + Vite 5 + Tailwind CSS 4 + Framer Motion
- Deployment: Vercel
- TypeScript: Yes (Premium tier)
- Refer to CLAUDE.md for all brand colors, fonts, and rules

---

## SERVICES TO FEATURE

1. Web Design
2. Web Development
3. SEO
4. Branding
5. Maintenance & Retainer

---

## SITE SECTIONS (Build in this order)

### 1. NAVBAR
- Fixed, transparent on load — transitions to dark with backdrop-blur on scroll
- Logo: "KODA" in Cormorant Garamond, gold, with a subtle geometric mark to the left
- Nav links: Services, Process, Work, Contact
- CTA button: "Start a Project" — gold outlined, fills on hover
- Mobile: hamburger menu → full-screen overlay, dark background, stacked links with stagger animation
- Smooth scroll to sections on click

---

### 2. HERO
- Full viewport height
- Background: deep near-black (#080808) with a subtle radial gold glow behind the headline — low opacity, not distracting. Add a fine grain texture overlay for depth.
- Layout: left-aligned content, large editorial headline
- Headline: "Built Beautiful.\nEngineered to Perform." — Cormorant Garamond, very large, multi-line, gold gradient on "Engineered to Perform"
- Subheadline: "We design and build premium websites that don't just look the part — they work. Every pixel has a purpose." — DM Sans, muted white, 18–20px
- CTAs: Primary — "Start a Project" (gold filled button), Secondary — "See Our Work" (ghost/outlined)
- Entrance animation: headline words stagger in from below, subheadline fades in after, CTAs slide up last — orchestrated sequence, 0.8s total
- Subtle animated element: a thin gold horizontal line that draws itself across the screen below the headline (SVG stroke animation, 1.2s ease)
- Custom cursor: small gold circle that scales up on hover over interactive elements (desktop only)
- Mobile: same atmosphere, single column, headline scales down fluidly via clamp(), gold glow retained

---

### 3. STATS BAR
- Full-width dark surface (#0F0F0F), thin gold top border
- 4 metrics, animated counters on viewport entry:
  - 50+ Projects Delivered
  - 98% Client Satisfaction
  - 5+ Years Experience
  - 3x Average ROI Increase
- DM Sans for numbers (large, gold), label text in muted white
- Stagger each counter by 0.1s
- Mobile: 2x2 grid

---

### 4. SERVICES
- Section headline: "What We Build" — Cormorant Garamond
- Subheading: "Every service we offer connects back to one goal — a website that performs."
- 5 service cards in a staggered asymmetric grid layout (not a uniform 3-column grid)
- Each card: dark surface (#0F0F0F), gold top border accent, service name, one-line description, subtle arrow icon bottom right
- Hover state: card lifts (translateY -4px), gold border intensifies, arrow slides right
- Cards animate in with stagger on scroll entry
- Services: Web Design / Web Development / SEO / Branding / Maintenance & Retainer
- Mobile: single column stack

---

### 5. PROCESS
- Section headline: "How We Work" — Cormorant Garamond
- 4-step horizontal timeline on desktop, vertical stack on mobile
- Steps:
  1. Discovery — "We learn your business, your goals, and your audience."
  2. Strategy — "We map the structure, copy direction, and conversion path."
  3. Build — "We design and develop with precision, performance, and purpose."
  4. Launch & Grow — "We deploy, monitor, and iterate. We don't disappear after handover."
- Each step: number in large gold Cormorant Garamond, step name, description
- Connecting line between steps animates in as user scrolls through section (SVG path draw animation)
- Mobile: vertical timeline with left gold line

---

### 6. WHY KODA
- Section headline: "Why Koda?" — Cormorant Garamond
- 3 differentiator blocks, large format, not cards — more editorial
- Layout: alternating left/right text and visual treatment
- Differentiators:
  1. **Purpose-Built** — "We don't build websites to look good in portfolios. We build them to solve your business problems."
  2. **Performance Obsessed** — "Every build targets Lighthouse 95+. Speed, accessibility, and SEO are non-negotiable — not optional add-ons."
  3. **Long-Term Partners** — "We stay involved after launch. Your growth is our benchmark for success."
- Scroll-triggered reveals, each block animates in from alternating sides
- Mobile: single column, full width

---

### 7. TESTIMONIALS
- Section headline: "What Our Clients Say"
- 3 testimonial cards in a horizontal scroll carousel on mobile, 3-column grid on desktop
- Each card: dark surface, subtle gold quote mark top-left, testimonial text, client name, company/role
- Use realistic placeholder testimonials — professional, specific, outcome-focused
- Autoplay carousel on mobile (pause on touch), dot indicators
- Cards fade and lift in on scroll entry

---

### 8. PORTFOLIO (PLACEHOLDER)
- Section headline: "Our Work"
- Subheading: "Case studies coming soon — built with the same standards we hold every client to."
- Display 3 placeholder project cards with:
  - Dark surface, aspect ratio 16:9 placeholder with gold gradient overlay
  - Project name (fictional but realistic: e.g. "Meridian Legal Group", "Apex Financial Advisors", "Northfield Property Co.")
  - Tags: e.g. Web Design · Branding
  - "View Project" link — disabled state for now (pointer-events: none, muted styling)
- Note in code comments: `// TODO: Replace with real Vercel demo URLs`
- This section will be activated once real demos are deployed

---

### 9. CONTACT
- Section headline: "Start a Project"
- Subheading: "Tell us about your business. We'll tell you what's possible."
- Contact form fields:
  - Full Name
  - Email Address
  - Company / Business Name
  - Service Interest (dropdown: Web Design / Web Development / SEO / Branding / Maintenance / Not Sure Yet)
  - Project Brief (textarea: "Tell us about your project...")
  - Submit button: "Send Message" — gold filled
- Form validation: all fields required, email format check
- Success state: form fades out, success message fades in — "We've received your message. Expect to hear from us within 24 hours."
- Contact details alongside form: email address, response time promise
- No WhatsApp on this site — professional email contact only
- Mobile: single column, full width form

---

### 10. FOOTER
- Dark, minimal
- Logo top left: "KODA" in gold
- Tagline below logo: "Built Beautiful. Engineered to Perform."
- Nav links: Services · Process · Work · Contact
- Bottom bar: © 2025 Koda Web Solutions. All rights reserved.
- Subtle gold top border on footer
- Mobile: stacked, centered

---

## DESIGN PRINCIPLES FOR THIS BUILD

- **Atmosphere over flatness** — the dark background should feel rich, not empty. Use radial glows, grain texture, and layered depth.
- **Gold is surgical** — use it on key moments only: headline accent, borders, CTAs, numbers, hover states. Never flood the page with it.
- **Typography does the heavy lifting** — Cormorant Garamond headlines should feel editorial and authoritative. Let them be large and confident.
- **Quiet sections create contrast** — not every section needs motion. Some should be still and let the content breathe. This makes the animated sections land harder.
- **Mobile is rich and immersive** — the darkness, the gold, the weight of the brand carries through on every screen size without compromise.
- **Custom cursor on desktop** — small gold dot that reacts to hover states. Disable cleanly on mobile/touch devices.

---

## ANIMATION STRATEGY

- Hero: orchestrated stagger sequence on load (headline → subheadline → CTAs → gold line draw)
- Navbar: background transition on scroll
- Stats: count-up on viewport entry
- Services: stagger card reveals on scroll
- Process: SVG path draw connecting steps as user scrolls
- Why Koda: alternating slide-in reveals
- Testimonials: fade + lift on entry
- All animations: `useInView` with `once: true`
- All animations: respect `prefers-reduced-motion`

---

## PERFORMANCE REQUIREMENTS

- Lighthouse 95+ across all categories
- All images: WebP, compressed, lazy loaded
- Fonts: Google Fonts with `font-display: swap`
- No render-blocking scripts
- `vercel.json` included (framework: null, buildCommand: vite build, outputDirectory: dist)
- `public/_headers` with security headers
- `public/sitemap.xml` and `robots.txt`

---

## SEO

- Title: "Koda Web Solutions — Built Beautiful. Engineered to Perform."
- Meta description: "Koda Web Solutions builds premium, high-performance websites for ambitious businesses. Web design, development, SEO, and branding — built with purpose."
- Open Graph tags
- JSON-LD: ProfessionalService schema
- Canonical link

---

## DELIVERABLES

Full React + Vite project, production-ready, deployable to Vercel via Git push.

```
koda-web-solutions/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── Services.tsx
│   │   ├── Process.tsx
│   │   ├── WhyKoda.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   ├── sitemap.xml
│   ├── robots.txt
│   └── _headers
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── README.md
```

---

## FINAL INSTRUCTION TO CLAUDE CODE

Enter plan mode. Present the full build plan — component by component, animation by animation, design decision by design decision. Confirm with the user before writing any code. Once approved, execute the full build in one pass. Do not stop between components asking for confirmation — plan first, build completely.
