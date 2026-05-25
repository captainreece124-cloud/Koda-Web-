# CLAUDE.md — Koda Web Solutions
Read this before writing any code.

---

## BRAND

**Koda Web Solutions** — Premium web design agency targeting US-based businesses.
Positioning: *Websites that solve real business problems.*

### Colors
```css
:root {
  --primary:     #D4AF37;  /* Gold accent */
  --primary-dim: #A8882A;  /* Muted gold */
  --bg:          #080808;  /* Near-black */
  --bg-surface:  #0F0F0F;  /* Cards/sections */
  --bg-border:   #1A1A1A;  /* Borders */
  --text:        #F5F5F0;  /* Warm off-white */
  --muted:       #888880;  /* Supporting text */
}
```
- No hardcoded hex in components — CSS variables only
- Gold is an accent, not a flood — use intentionally

### Typography
- **Headings:** Cormorant Garamond
- **Body:** DM Sans
- Never use: Inter, Roboto, Arial, system fonts
- Fluid scaling via `clamp()` — letter-spacing -0.02em on large headings
- `font-display: swap` always

### Tone
White-collar professional. Problem-first. Lead with outcomes, not features.

---

## STACK (Non-Negotiable)

- **React 19** + **Vite 5** + **Tailwind CSS 4** + **Framer Motion**
- No vanilla HTML/CSS/JS. No GSAP. No Netlify manual uploads.
- Deployment: **Vercel via Git** only

---

## ANIMATIONS (Framer Motion)

- Entrances: 0.5–0.8s ease-out
- Hover: 0.2–0.3s
- Stagger: 0.08–0.1s per item
- Scroll reveals: `useInView` with `once: true`
- Animate `transform` and `opacity` only — never width/height/top/left
- Always include `prefers-reduced-motion`
- Desktop: full suite — Mobile: simplified, never removed

---

## MOBILE

Rich and immersive — not an afterthought.
- Brand weight (dark, gold) carries through on every screen size
- Touch targets: 44×44px minimum
- Custom cursor: desktop only — disable on mobile
- Test at: 375px / 768px / 1024px / 1440px

---

## PERFORMANCE TARGETS

| Metric | Target |
|---|---|
| Lighthouse Performance | 95+ |
| LCP | < 2.5s |
| CLS | < 0.1 |

- All images: WebP, compressed, `loading="lazy"` below fold
- No render-blocking scripts — use `defer`

---

## PROJECT STRUCTURE

```
src/
  components/   ← PascalCase (Hero.jsx, Services.jsx)
  styles/       ← globals.css
  App.jsx / main.jsx / index.css
public/
  sitemap.xml / robots.txt / _headers
vercel.json / vite.config.js / tailwind.config.js
```

### vercel.json
```json
{
  "framework": null,
  "buildCommand": "vite build",
  "outputDirectory": "dist"
}
```

---

## SERVICES

Web Design · Web Development · SEO · Branding · Maintenance & Retainer

---

## NEVER

- Vanilla HTML or GSAP
- Hardcoded hex values in components
- Generic AI aesthetics (purple gradients, cookie-cutter layouts)
- Mobile as an afterthought
- Build without a confirmed brief — ask first, always
