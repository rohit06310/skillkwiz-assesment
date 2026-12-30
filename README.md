# SkillKwiz — Skill Assessment Solutions

SkillKwiz is a Next.js web application for a skill assessment and hiring verification platform (**"Verified Skills, Simplified Hiring"**) that connects employers and candidates for proctored skill evaluations in secure testing centers.

## Features

- **Landing Page (`/`):**
  - 4-slide featured banner carousel highlighting secure testing centers, multi-layered identity verification, talent selection, and the skill library.
  - Animated skill authentication showcase and value proposition cards (Skill Library, Secure Testing, Flexible Pricing).
  - Client testimonials carousel and sign-in / sign-up entry section.
- **About Us (`/about`):**
  - Company vision, mission, and purpose cards, leadership overview, and embedded video presentation.
- **Services Portal (`/services`):**
  - **Employee Flow:** Registration and assessment slot scheduling (company selection, location, testing center, date/time, and confirmation modal).
  - **Employer Flow:** Registration, employer profile, skill assessment requests (candidate details, resume upload, skill tags, cost unit, and confirmation modal), and candidate list with search/filters and downloadable sample assessment reports.
- **Blog (`/blog`):**
  - Curated articles on upskilling, gamified learning, soft vs. hard skills, and career growth.

## Tech Stack

- **Framework:** Next.js `15.2.4` (App Router, Turbopack)
- **Language:** TypeScript `^5`, React `^19`
- **Styling & UI:** Tailwind CSS `^3.4.17`, Radix UI / shadcn/ui components (`components/ui/`), Lucide React icons, Framer Motion
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`

## Project Structure

```text
skillKwiz/
├── app/
│   ├── about/page.tsx        # About Us page
│   ├── blog/page.tsx         # Blog & knowledge articles page
│   ├── services/page.tsx     # Employee & Employer services portal
│   ├── globals.css           # Global styles & animations
│   ├── layout.tsx            # Root layout with SiteHeader & SiteFooter
│   └── page.tsx              # Home page
├── components/
│   ├── ui/                   # Reusable Radix/shadcn UI primitives
│   ├── authenticate-skills-section.tsx
│   ├── employee-registeration.tsx
│   ├── employer-assessment-request.tsx
│   ├── employer-candidate-list.tsx
│   ├── employer-profile.tsx
│   ├── employer-registeration.tsx
│   ├── letter-carousel.tsx
│   ├── login-form.tsx
│   ├── login-section.tsx
│   ├── schedule-assessment.tsx
│   ├── site-footer.tsx
│   ├── site-header.tsx
│   ├── success-message.tsx
│   ├── testimonials-section.tsx
│   └── why-choose-section.tsx
├── public/
│   ├── downloads/            # Sample downloadable assessment report
│   └── images/               # Logos, banners, videos, and page assets
├── package.json
└── tailwind.config.ts
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- `npm` (or `pnpm`)

### Installation & Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs `next lint` |

## Current Scope

This repository is a frontend application using local React state and mock data for authentication, candidate lists, and assessment scheduling. Backend API routes and database persistence are not yet connected.
