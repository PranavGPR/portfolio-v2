# Agent Guardrails

Read this file and `PRODUCT.md` before making changes in this repository.

## Stack & Commands

- **Stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, `lucide-react`, `react-icons`.
- **Dev:** `npm run dev`
- **Build check (required after edits):** `npm run build` (`tsc && vite build`)

## Non-Negotiable Rules

1. **Clean URLs:** In-page navigation must never add URL hashes or mutate paths (`/` remains clean; use `scrollIntoView` with `prefers-reduced-motion` support and `scroll-mt-24` on sections).
2. **No Hardcoded Secrets:** The contact form uses Web3Forms via `import.meta.env.VITE_WEB3FORMS_KEY` with `mailto:` fallback. Never hardcode API keys or tokens, and never commit `.env`.
3. **Visual System & Brand:**
   - Preserve the Apple Liquid Glass system (`liquid-glass`, `liquid-glass-pill` in `src/style.css`), `Figtree` (headings) + `Plus Jakarta Sans` (body), and the sky/slate/obsidian palette across `light`, `dark`, and `system` themes.
   - Keep the custom SVG monogram `Loader` (`src/components/Loader.tsx`), `public/favicon.svg`, and chained `ZohoLogo` (`src/components/Icons.tsx`).
   - Reserve animated `gradient-text` (`bg-clip-text` + `bg-gradient-*`) for the hero display name (`Pranav G` in `src/App.tsx`); do not add it to other headings or metrics, and avoid unrequested heavy CSS `blur()` layers that degrade mobile GPU performance.
4. **Navigation & Mobile Fit:**
   - Keep `Navbar` (`src/components/Navbar.tsx`) at ≤5 top-level links so the theme toggle never clips on `390px` mobile viewports.
   - Maintain zero horizontal overflow on desktop (`1440x900`) and mobile (`390x844`).
   - Avoid duplicate social link blocks across adjacent sections.
5. **Accessibility & Motion:**
   - Keep the `Skip to main content` link (`src/App.tsx`) and `inert` on background content while `Loader` is active.
   - All interactive controls must have `focus-visible:ring-2` styles and ≥44×44px touch targets for icon/compact buttons.
   - Maintain ≥4.5:1 text/placeholder contrast on translucent glass in both Light and Dark modes.
   - Forms (`src/components/ContactSection.tsx`) must wire `aria-describedby`, `role="alert"`, `role="status" aria-live="polite"`, `autoComplete`, and `res.ok` checks.
   - Honor `prefers-reduced-motion` in both CSS (`src/style.css`) and JS/Framer Motion (`Loader`, `MotionConfig`, smooth scrolling).
6. **Content & Data Integrity:**
   - Store all profile, experience, skill, education, and project data in `src/data/portfolio.ts`.
   - Never fabricate metrics, claims, or live links; omit `link` on `ProjectItem` when no live deployment exists.
7. **Git Hygiene:**
   - Do not commit `.env`, `.gemini/`, or `.impeccable/`.

## Verification Before Finishing

- Run `npm run build` and ensure exit code `0`.
- For UI edits, run `.gemini/skills/impeccable/scripts/impeccable.cmd detect --json <changed-files>` (when available) and verify rendered Light/Dark views on desktop and mobile with zero console errors.
