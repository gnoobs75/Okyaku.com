# Okyaku - AI-Native CRM & Marketing Hub

## Project Overview

**Okyaku** (おぐめ 宿) is a self-hosted, AI-enabled CRM and marketing platform with a one-time purchase model. No subscriptions, no per-seat pricing, no AI tax.

### Core Value Proposition
- **Pay Once. Own Forever.** - One-time purchase vs endless subscriptions
- **AI Included** - Llama 3.1 via Ollama, unlimited usage, runs locally
- **Data Sovereignty** - Self-hosted on your infrastructure
- **Unlimited Users** - No per-seat pricing penalties
- **Source Code Included** - Full ownership and customization

---

## Project Structure

```
C:\Claude\Okyaku.com\
├── Assets/                    # Brand assets (16 SVG logos)
│   ├── logo-full-color.svg
│   ├── logo-dark-bg.svg
│   ├── favicon.svg
│   ├── og-image.svg
│   └── preview.html           # Asset preview page
├── website/                   # Marketing website (React)
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── PricingComparison.tsx
│   │   │   ├── AIShowcase.tsx
│   │   │   ├── Comparison.tsx
│   │   │   ├── TargetAudience.tsx
│   │   │   ├── CTA.tsx
│   │   │   └── Footer.tsx
│   │   ├── App.tsx
│   │   └── index.css          # Tailwind + custom styles
│   ├── public/                # Static assets
│   ├── dist/                  # Production build
│   └── package.json
├── marketing.md               # Full marketing copy & positioning
├── Okyaku_BizPlan.docx        # Business plan
├── start-website.bat          # One-click website launcher
└── CLAUDE.md                  # This file
```

---

## Quick Start

### Marketing Website

**One-click launch:**
```batch
start-website.bat
```
Opens at: **http://localhost:5174/**

**Manual commands:**
```bash
cd website
npm install      # First time only
npm run dev      # Dev server (port 5174)
npm run build    # Production build
npm run preview  # Preview production
```

---

## Tech Stack

### Marketing Website
- **React 18** + TypeScript
- **Vite** - Build tool
- **Tailwind CSS 3** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

### Brand Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Primary Red | `#E63232` | Main brand color |
| Red Light | `#FF4D4D` | Gradients, hover states |
| Dark | `#2D2D2D` | Text, dark backgrounds |
| Dark Deep | `#1a1a1a` | Footer, dark sections |
| Light | `#FAFAFA` | Light backgrounds |
| Gray | `#666666` | Secondary text |

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300-900

---

## Marketing Positioning

### Primary Tagline
> "Pay Once. Own Forever. No Subscriptions."

### Key Differentiators
1. **vs Subscription Model** - $72K-$84K savings over 5 years
2. **vs AI Add-ons** - AI included free (competitors charge $50-200/user/mo)
3. **vs Cloud Lock-in** - Self-hosted, data never leaves your servers
4. **vs Per-Seat Pricing** - Unlimited users included

### Target Audiences
- Growing businesses tired of per-seat pricing
- Privacy-conscious organizations (GDPR, HIPAA)
- Technical teams wanting source code access
- Cost-conscious leaders preferring CapEx over OpEx

---

## Assets

### Logo Variants
- `logo-full-color.svg` - Primary logo (light backgrounds)
- `logo-dark-bg.svg` - Inverted (dark backgrounds)
- `logo-mono-black.svg` - Monochrome black
- `logo-mono-white.svg` - Monochrome white
- `header-logo-wide.svg` - Wide horizontal format
- `header-logo-compact.svg` - Compact format
- `logo-horizontal-tagline.svg` - With tagline
- `logo-mark-only.svg` - Icon only (compass/eye mark)

### Social & Favicons
- `social-square.svg` / `social-square-dark.svg`
- `og-image.svg` (1200x630)
- `favicon.svg`, `favicon-16.svg`, `favicon-32.svg`
- `apple-touch-icon.svg` (180x180)

---

## CRM Product Features (for reference)

### Core CRM
- Contact & Company Management
- Deal Pipeline (Kanban)
- Activity Tracking
- Email Marketing Hub
- Social Media Command Center

### AI Suite
- Content Generation (platform-optimized)
- Social Listening & Sentiment Analysis
- Hashtag Research
- Competitor Intelligence
- A/B Testing
- Engagement Automation

### Tech Stack (CRM App)
- Frontend: React 18, TypeScript, Tailwind, Recharts, TipTap
- Backend: FastAPI (Python), PostgreSQL
- AI: Ollama + Llama 3.1

---

## Links

- **GitHub**: https://github.com/gnoobs75/Okyaku
- **Marketing Site**: http://localhost:5174 (local dev)
