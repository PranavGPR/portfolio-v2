# portfolio-v2

Personal portfolio website for **Pranav G** (Full Stack Engineer @ Zoho), built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion** using an **Apple Liquid Glass** aesthetic.

## Features

- **Liquid Glass UI**: Translucent glass surfaces (`backdrop-filter`), specular rim highlights, and pre-feathered radial gradient ambient lighting.
- **Custom Monogram Loader**: Animated SVG monogram (`Loader.tsx`) emerging from darkness with an expanding light bloom.
- **Scroll-Driven Experience Timeline**: Alternating vertical timeline (`TimelineItem.tsx`) that fills with scroll progress and reveals each role as the bar reaches its node.
- **Mobile Performance Optimized**: Automatically scales down `backdrop-filter` blur, switches to static radial-gradient orbs on mobile/touch devices, and avoids expensive animated CSS blur filters.
- **Data-Driven Content**: Profile, experience, education, core expertise, and projects are centralized in `src/data/portfolio.ts`.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Framer Motion
- **Icons**: Lucide React + custom SVG icons
- **Fonts**: Figtree (headings) & Plus Jakarta Sans (body)

## Project Structure

```text
src/
├── components/
│   ├── AmbientBackground.tsx   # Radial-gradient orbs, rings, and cursor spotlight
│   ├── Footer.tsx              # Icon-driven footer with social links & back-to-top
│   ├── Icons.tsx               # Custom GitHub & LinkedIn SVG icons
│   ├── Loader.tsx              # Initial SVG monogram loader
│   ├── Navbar.tsx              # Floating Liquid Glass dock with sliding hover pill
│   ├── ProjectCard.tsx         # Reusable project card (featured & compact variants)
│   ├── SectionHeader.tsx       # Unified section header & motion variants
│   ├── SectionScrollDown.tsx   # Section-to-section scroll button
│   ├── SocialLinks.tsx         # Reusable social icon buttons
│   └── TimelineItem.tsx        # Scroll-triggered experience timeline item
├── data/
│   └── portfolio.ts            # Portfolio content & links
├── App.tsx                     # Main page composition
├── main.tsx                    # Entry point
└── style.css                   # Tailwind v4 & Liquid Glass styles
```

## Getting Started

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```
