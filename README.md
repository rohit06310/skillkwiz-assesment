# SkillKwiz

SkillKwiz is a skill-assessment website for candidates and employers. It presents assessment services, learning resources, and sample candidate workflows in a responsive Next.js application.

## Features

- Four-slide homepage banner with keyboard-accessible controls and reduced-motion support
- Pages for the company, services, and assessment-related articles
- Candidate and employer registration flows
- Employer candidate-list demo with a downloadable sample assessment report
- Responsive layout and locally hosted images, animations, and video

> **Demo notice:** Authentication, registration, assessment scheduling, and candidate records are front-end demonstrations. They do not connect to an authentication provider or backend, and the downloadable report contains sample data only.

## Tech stack

- [Next.js](https://nextjs.org/) 15 with the App Router
- [React](https://react.dev/) 19 and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/) and [Lucide](https://lucide.dev/)

## Requirements

- Node.js 18.18 or newer
- pnpm (the project includes a `pnpm-lock.yaml`)

If pnpm is not installed separately, use Corepack, which ships with supported Node.js releases.

## Run locally

Clone the repository and install its dependencies:

```bash
git clone https://github.com/rohit06310/skillkwiz-assesment.git
cd skillkwiz-assesment
corepack pnpm install
```

Start the development server:

```bash
corepack pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Purpose |
| --- | --- |
| `corepack pnpm dev` | Start the development server with Turbopack |
| `corepack pnpm build` | Create an optimized production build |
| `corepack pnpm start` | Serve the production build |
| `corepack pnpm lint` | Run the configured Next.js lint command |

## Project structure

```text
app/                  App Router pages and global styles
components/           Site sections, forms, and reusable UI components
hooks/                Shared React hooks
lib/                  Shared utilities
public/               Images, video, animations, and sample downloads
styles/               Additional global styles
```

## Main routes

| Route | Page |
| --- | --- |
| `/` | Homepage and featured banner carousel |
| `/about` | Company information and video |
| `/services` | Login, registration, and assessment demo flows |
| `/blog` | Learning and skills articles |
| `/services?signup=true` | Employee sign-up flow |
