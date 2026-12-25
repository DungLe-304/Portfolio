# AGENTS.md

Single source of truth for Claude Code and OpenAI Codex. `CLAUDE.md` only imports this file, so edit shared context here.

# Part 1: Static Project Context

## Overview
Single-page portfolio for Dung C. Le (a.k.a. Tony Le; Data Science, Truman State University), used for Summer 2027 applications: health data research first; data analyst, data science and data engineering internships second.
The site is fully static: no API routes, database, or environment variables. It deploys on Vercel, with no `vercel.json` or CI config in the repo.

## Tech Stack
- Next.js 16.4.6 (App Router), React 19, TypeScript 5.9 (`strict`)
- Tailwind CSS 3.4, PostCSS, Autoprefixer
- Lucide React 1.x, `next/font` (self-hosted Newsreader, Geist, Geist Mono)
- ESLint 9 flat config with `eslint-config-next`
- npm with `package-lock.json`; Next.js 16 needs Node 20.9+, and the version is not pinned

## Key Directories
```text
src/app/                 Root layout, metadata, page, sitemap, robots, icon, Open Graph image, fonts/
src/components/layout/   Navbar, Footer
src/components/sections/ Hero, Research, Experience, Projects, Skills, Leadership, Honors, Education, Contact
src/components/ui/       ReportSection, Reveal, ButtonLink, TextLink, SectionGlyph,
                         SkillGrid, CommandMenu, BarChart, IntervalChart, ProjectMeta,
                         ImageDialog, ThemeToggle, Mark, PrintExpand
src/content/resume.ts    All typed site content
src/styles/globals.css   Tailwind entry, theme variables, reveal and print styles
src/types/               Ambient type declarations
public/images/           avatar.jpg, projects/, awards/, certifications/, logos/
public/documents/        Resume, certificates, pitch deck
docs/superpowers/        Redesign spec and implementation plan
.claude/                 Claude Code agents, skills, launch config, coding guidelines
.agents/skills/          Codex skills
.codex/agents/           Codex agents
```

## Commands
```bash
npm install        # install dependencies
npm run dev        # dev server at localhost:3000
npx tsc --noEmit   # type-check
npm run lint       # ESLint
npm run build      # production build
npm run start      # serve the production build
```

There is no test runner. A change is verified when:
- `npx tsc --noEmit`, `npm run lint`, and `npm run build` all pass with no new warnings.
- For UI changes, the affected section is checked at 375px and 1440px in light and dark mode, with no console errors.

## Coding Conventions
- **Content:** every fact comes from the owner's resume or an owner-confirmed item. Keep content in `src/content/resume.ts`, not in components.
- **Components:** use TypeScript with explicit prop interfaces. Default to Server Components; add `"use client"` only when required.
- **Sections:** wrap non-hero sections in `ui/ReportSection` (`variant="page"` for full sections, `"cell"` for the closing bento band). Use `ui/Reveal` for scroll motion. Content must stay visible without JavaScript and in print: accordions use native `<details>` that open for print.
- **Navigation:** anchors are `#research`, `#experience`, `#projects`, `#skills`, `#leadership`, `#honors`, `#education`, `#contact`. Nav links live in `resume.nav`.
- **Styling:** prefer Tailwind utilities over `@apply`. Use theme tokens only:
  - colors: `paper`, `surface`, `ink`, `muted`, `rule`, `accent`, `accent-soft`, `on-accent`, `chart`, `live`
  - type: `hero`, `title`, `card-title`, `item-title`, `stat`, `label`
  - space: `cell`, `section`, `section-sm`
  - radius: `tag`, `control`, `card`
  - shadow: `lift`, `frame`
  - motion: `duration-fast`, `duration-slow`, `ease-out-soft`, `animate-fade-in`

  Every text pair must stay at WCAG AA or better.
- **Theme:** "Paper-first" design (spec: `docs/superpowers/specs/2026-11-24-blend-design.md`): warm cream with a charcoal-brown dark mode, applied through the `dark` class on `<html>`. Light is the default for everyone, and dark applies only after the visitor toggles it, with the choice saved.
- **Images:** use `next/image`, with assets under `public/`.
- **Imports:** `@/*` resolves to `src/*`.
- **Language:** all text, comments, and documentation are in English.
- **Git:** use imperative commit subjects of at most 72 characters. Never force-push or rewrite history.

## Working Principles
Full text: `.claude/karpathy-guidelines.md`.
1. **Think first:** state assumptions, surface tradeoffs, and ask when something is unclear.
2. **Keep it simple:** write the minimum code, with no speculative features or abstractions.
3. **Be surgical:** every changed line must trace to the request. Mention unrelated problems instead of fixing them.
4. **Verify:** define success criteria and run the checks above before reporting done.

## Agent Tooling
| Purpose | Claude Code | Codex |
| --- | --- | --- |
| Instructions | `CLAUDE.md` → `AGENTS.md` | `AGENTS.md` |
| Skills | `.claude/skills/` | `.agents/skills/` |
| Commit agent | `.claude/agents/git-committer.md` | `.codex/agents/git-committer.toml` |

When changing a skill or agent, update its counterpart in the same session.

---

# Part 2: Dynamic Handoff Ledger

Read this before starting work. Before ending a session, overwrite the sections below so they describe the current state. Keep entries short, and leave history to git.

## Last Active Agent
Claude Code (`claude-opus-5-6`), 2026-12-25

## Current Objective
Reposition the resume, GitHub profile, and site toward health data research (spec: `docs/superpowers/specs/2026-12-18-health-research-positioning-design.md`). Both resumes and the profile README are done. The site follows the owner's 2026-12-21 resumes, and those changes are committed to `main`.

The "Paper-first" redesign (V2 of the Vercel × Anthropic blend) is live. It was merged into `main` through PR #1 (merge commit `9436d4e`), and the `redesign/blend` branch has been deleted.

Owner decisions (2026-11-24):
- V2 Paper-first was picked over V1 Grid-first.
- The site is light by default for everyone. Dark mode applies only after the visitor toggles it.
- Visual changes only: every fact, number, link, and section stays.

Owner decisions (2026-12-21):
- The healthcare resume is the primary download and the general resume is second.
- Differences between the site and the resumes that the owner reviewed stay as they are: RoofWatt MW and CO₂ figures, the Supermarket project, and President's List are on the site but in neither resume. Coursework is in a resume but not on the site.

Owner decisions (2026-12-22, replacing earlier ones on the same topics):
- Target roles are data analyst, data science and data engineering internships. The headline, availability, and intro stay focused on health data research.
- Coding Agent Teamwork is on the site, right after RoofWatt.
- PyTorch, FastAPI, Flask, MongoDB, TypeScript, and Azure are removed from the site's skills. The other skills stay.
- The SAT results lead with the 18.5-point public/private gap. The correlations (r) stay only in the chart.

## Completed
- Site: the sepsis project is a full-width Research section that replaces Highlights. All other projects use one compact card. Skills is now "Methods & Tools" (the anchor is still `#skills`).
- Two resumes on the site: `DungLe_Resume_HealthcareResearch.pdf` ("Research Resume", primary) and `DungLe_Resume.pdf` ("General Resume"). The navbar text stays "Resume" because the longer label wraps at 768px. The unlinked `dung-le-resume.pdf` is a copy of `DungLe_Resume.pdf` so old links work; update both together.
- General resume PDF replaced on 2026-12-25 with the owner's version that has the updated Coding Agent Teamwork entry. The research resume does not mention that project.
- Coding Agent Teamwork (repo `coding-agent-teamwork`) was renamed on 2026-12-23 on the site and in the profile README. Its slug, and so its anchor, is `#coding-agent-teamwork`. On 2026-12-25 its text (15+ releases, 150+ tests, agents review each other's changes) was updated on the site and in the profile README, and the site got a new image. Its card shows `coding-agent-teamwork-overview-v2.png` (use a new file name for each new version, so that visitors do not see a cached image), and "View diagram" opens the same file at full size, because the smallest text is hard to read on the card.
- VinSmart Future bullets match the resume word for word. The owner cannot support the earlier claims about this role, so do not restore them from git history.
- GPA updated to 3.79 on the site and the resume (owner-confirmed).
- The former "Walmart" project is now "Supermarket Sales Analytics Dashboard", because the data is not Walmart's. It credits its source tutorial and covers the dbt, Airflow, and Docker pipeline. The repo is now `supermarket-sales-analytics`; the slug, image names, and `walmart_dashboard.html` file name are unchanged.
- Skills: added LightGBM and a Data Engineering group (ETL, Airflow, dbt, Docker, CI/CD), confirmed by the owner. The current resumes do not list CI/CD.
- RoofWatt counts: the agent screens 185 Houston office buildings and ranks the 171 large enough for solar.
- Profile README (`DungLe-304/DungLe-304`): target roles, VinSmart bullets, project table (RoofWatt, Coding Agent Teamwork, SAT, Supermarket), and toolkit icons (no Azure) match the site. Update both when a shared fact changes.
- Resume: the LaTeX source is kept outside the repo by the owner; the PDFs in `public/documents/` are the compiled copies.
- Reference brief, V1/V2 mockups, and design spec are in `docs/superpowers/`.
- Tokens and fonts (Geist, Geist Mono, Newsreader).
- Rebuilt sections:
  - Navbar and hero
  - Experience accordion timeline
  - Projects (compact cards since 2026-12-18)
  - Skills linked to project stacks
  - Closing bento band
  - ⌘K menu
- Production deploy of `9436d4e` succeeded on Vercel.
- Lighthouse on the local production build:
  - mobile: 95 / 100 / 100 / 100
  - desktop: 100 in all four categories
  - CLS is 0 on both.

## Modified Files
All work is committed on `main`. No work is in progress.

## Known Issues
1. **Browser coverage.** Automated checks ran in Chromium only. Safari and Firefox need a manual check, especially the `::details-content` accordion animation, which falls back to an instant open.
2. **Portrait.** The bright blue backdrop of `avatar.jpg` still clashes with the cream. A version with a neutral or removed background would help.
3. **Old claims in git history.** Earlier commits still contain the removed VinSmart claims and old resume PDFs. History is not to be rewritten.
4. **Unrendered field.** `Project.problem` in `src/content/resume.ts` is not displayed by any component.
5. **RoofWatt demo sleeps.** `roofwatt.streamlit.app` goes to sleep without visitors and then shows a wake-up button instead of the app. It was asleep on 2026-12-22.
6. **Link checks.** LinkedIn returns 999 to automated visitors. The owner treats that as passing.
7. **PDF text checks.** `pdftotext` is not installed on the owner's Mac, so a scan that uses it finds nothing and looks clean. Extract the text with macOS PDFKit (Swift) instead, and confirm that the output is not empty.

## Immediate Next Steps
1. Owner: send one or two sentences on why medicine for the site and profile README, and decide whether to show the resume's coursework on the site.
2. Owner: check the live site in Safari and Firefox.
3. Owner: wake the RoofWatt demo before sending applications.
4. Owner: consider a portrait with a neutral or removed background.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
