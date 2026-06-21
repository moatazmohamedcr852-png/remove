# Re-Move — RehabAssist-ESP32

> A wearable, AI-ready rehabilitation platform that guides patients through prescribed arm exercises while keeping therapists in full control.

Re-Move is the consumer-facing product website for **RehabAssist-ESP32** — a wearable, ESP32-based rehabilitation platform that assists patients through prescribed arm exercises while keeping therapists in full control. The site is a 3D-animated, horizontal-scrolling, single-page experience built with Next.js 16, React 19, TypeScript, Tailwind CSS, and shadcn/ui.

---

## ✨ Highlights

- **3D animated hero & panels** — Cinematic, motion-driven storytelling across horizontal scroll
- **Three-mode architecture** — Record · Assist · Calibrate operation modes for the RehabAssist device
- **Safety-first narrative** — Clinical-grade safety architecture presented for both patients and investors
- **BLE ecosystem** — Bluetooth Low Energy device pairing flow visualized end-to-end
- **Pain detection AI roadmap** — Forward-looking research & development roadmap section
- **Premium motion design** — Magnetic buttons, custom cursor, noise overlay, scroll-reveal orchestration
- **Patient + therapist voices** — Comments/testimonials section with real-world tone
- **Purchase & demo request** — Buy panel + contact form for clinical and consumer leads
- **FAQ** — Address common clinical, technical, and commercial questions

---

## 🧱 Tech Stack

| Layer | Technology |
|------|------------|
| Framework | **Next.js 16** (App Router) |
| Language | **TypeScript 5** |
| UI | **React 19**, **Tailwind CSS**, **shadcn/ui** (Radix primitives) |
| Database | **Prisma ORM** (SQLite by default — swap to Postgres for production) |
| Animations | Framer Motion + custom scroll-driven hooks |
| Icons | `lucide-react` |
| Forms | `react-hook-form` + `zod` |
| Fonts | `@fontsource/inter`, `@fontsource/space-grotesk` |

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
# using bun (recommended — matches lockfile)
bun install

# or npm / pnpm
npm install
```

### 2. Configure environment

Copy the example env file and adjust if needed:

```bash
cp .env.example .env
```

```env
# Prisma database URL (SQLite by default)
DATABASE_URL="file:./db/custom.db"
```

### 3. Initialize the database

```bash
bun run db:push      # create schema
bun run db:generate  # generate Prisma client
```

### 4. Run the dev server

```bash
bun run dev
```

Open <http://localhost:3000>.

### 5. Production build

```bash
bun run build
bun run start
```

---

## 📁 Project Structure

```
.
├── src/
│   ├── app/                    # Next.js App Router entry
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css         # Global styles + design tokens
│   │   └── api/route.ts        # API routes
│   ├── components/
│   │   ├── re-move/            # Re-Move product site components
│   │   │   ├── ReMoveSite.tsx  # Main site orchestrator
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx       # Problem statement / solution overview
│   │   │   ├── Features.tsx    # How it works / three modes / safety / BLE / AI roadmap
│   │   │   ├── Comments.tsx    # Testimonials / patient & therapist voices
│   │   │   ├── Contact.tsx     # Contact + FAQ
│   │   │   ├── Buy.tsx         # Purchase / request demo
│   │   │   ├── TopBar.tsx
│   │   │   ├── SideNav.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── CustomCursor.tsx
│   │   │   ├── MagneticButton.tsx
│   │   │   ├── NoiseOverlay.tsx
│   │   │   └── ScrollHint.tsx
│   │   └── ui/                 # shadcn/ui primitives
│   ├── hooks/
│   │   ├── use-reveal.ts       # Scroll-reveal animation hook
│   │   ├── use-mobile.ts
│   │   └── use-toast.ts
│   └── lib/
│       ├── utils.ts            # cn() and helpers
│       └── db.ts               # Prisma client
├── prisma/
│   └── schema.prisma
├── public/
│   ├── re-move/                # Product images & videos
│   │   ├── img-1.png … img-10.png
│   │   └── vid-1.mp4 … vid-8.mp4
│   ├── logo.svg
│   └── robots.txt
├── examples/
│   └── websocket/              # WebSocket example (frontend + server)
├── components.json             # shadcn/ui config
├── tailwind.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── tsconfig.json
├── next.config.ts
├── Caddyfile                   # Reverse proxy config (optional, production)
└── package.json
```

---

## 🎨 Design System

Re-Move uses a warm, clinical-premium palette — intentionally rejecting the "AI-generated" look of pure black, neon blue, and cyberpunk gradients.

| Token | Hex | Use |
|------|-----|-----|
| **Shell White** | `#FAF8F5` | Primary background |
| **Warm Gray** | `#ECE8E1` | Subtle surfaces, dividers |
| **Titanium** | `#9398A0` | Structure, icons, secondary text |
| **Joint Charcoal** | `#1B2027` | Primary typography |
| **Slate Teal** *(accent — clinical calm)* | `#3D6F75` | CTAs, highlights, key data |

Typography: **Space Grotesk** for display, **Inter** for body — paired for a precise-yet-human clinical tone.

---

## 🧪 Sections

The site is a horizontal-scroll single-page experience composed of these panels:

1. **Hero** — Cinematic product reveal
2. **About** — Problem statement & solution overview
3. **Features** — How it works · Three modes (Record / Assist / Calibrate) · Safety architecture · BLE ecosystem · Pain detection AI roadmap · Use cases · Technical highlights
4. **Comments** — Patient & therapist testimonials
5. **Buy** — Purchase & request demo
6. **Contact** — Contact form + FAQ

---

## 📦 Deployment

The included `Caddyfile` shows a production reverse-proxy setup. For typical deployment:

- **Vercel** — push to GitHub, import repo, done.
- **Self-hosted** — `bun run build`, then serve `.next/standalone` behind Caddy/Nginx.

Make sure to set `DATABASE_URL` to a persistent database (Postgres recommended) in production.

---

## 📝 License

Proprietary — © Re-Move / RehabAssist-ESP32 team. All rights reserved.
