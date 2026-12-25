# AGENTS.md

Single source of truth for the rules that Claude Code, OpenAI Codex, and Google Antigravity share. `CLAUDE.md` only imports this file. Session state is in `docs/handoff.md`, never here.

## Overview
Single-page portfolio for Dung C. Le (a.k.a. Tony Le; Data Science, Truman State University), used for Summer 2027 applications: health data research first; data analyst, data science and data engineering internships second.
The site is fully static: no API routes, database, or environment variables. It deploys on Vercel, with no `vercel.json` or CI config in the repo.
Goals and scope: `docs/project-brief.md`.

## Tech Stack
- Next.js 16.4.6 (App Router), React 19, TypeScript 5.9 (`strict`)
- Tailwind CSS 3.4, PostCSS, Autoprefixer
- Lucide React 1.x, `next/font` (self-hosted Gabarito for display, Geist for text)
- ESLint 9 flat config with `eslint-config-next`
- npm with `package-lock.json`; Next.js 16 needs Node 20.9+, and the version is not pinned

## Key Directories
```text
src/app/                 Root layout, metadata, page, sitemap, robots, icon, Open Graph image, fonts/
src/components/layout/   Navbar, Footer
src/components/sections/ Hero, Research, Projects, Experience, Leadership, Education, Skills, Honors, Contact
src/components/ui/       Desk, OutcomeExplorer, ProjectFilter, RoleRow, ThemedImage,
                         ReportSection, ButtonLink, TextLink, CommandMenu, BarChart,
                         IntervalChart, ProjectMeta, ImageDialog, ThemeToggle, Mark,
                         PrintExpand
src/content/resume.ts    All typed site content
src/content/desk.ts      Desk objects, their links, and the prepared questions
src/lib/theme.ts         Reads and switches the theme
src/styles/globals.css   Tailwind entry, theme variables, print styles
src/types/               Ambient type declarations
public/images/           desk/, projects/, awards/, certifications/, logos/
public/documents/        Resume, certificates, pitch deck
docs/                    Obsidian vault: brief, handoff, devlog/, decisions/, ideas
docs/superpowers/        Design specs, plan, and mockups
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
- **Content:** every fact comes from the owner's resume or an owner-confirmed item. Keep content in `src/content/`, not in components. Read `docs/decisions/` before changing a fact, project, skill, or document.
- **Components:** use TypeScript with explicit prop interfaces. Default to Server Components; add `"use client"` only when required.
- **Sections:** wrap non-hero sections in `ui/ReportSection` (`ground` is `paper`, `wall`, or `screen`; `variant="sub"` for a smaller section that continues the one above). Content must stay visible without JavaScript and in print: filters hide only after a click, and accordions use native `<details>` that open for print.
- **Navigation:** anchors are `#research`, `#experience`, `#projects`, `#skills`, `#leadership`, `#honors`, `#education`, `#contact`. Nav links live in `resume.nav`.
- **Styling:** prefer Tailwind utilities over `@apply`. Use theme tokens only:
  - colors: `paper`, `surface`, `ink`, `muted`, `rule`, `accent`, `accent-soft`, `on-accent`, `chart`, `wall`, `band`, `wood`, `book`
  - type: `hero`, `title`, `card-title`, `item-title`, `stat`, `label`
  - space: `cell`, `section`, `section-sm`
  - size: `page`, `prose`, `scene`, `cover`
  - radius: `tag`, `control`, `card`
  - shadow: `lift`, `frame`
  - motion: `duration-fast`, `duration-slow`, `ease-out-soft`, `animate-fade-in`, `animate-beacon`

  Every text pair must stay at WCAG AA or better.
- **Theme:** "The desk" (spec: `docs/superpowers/specs/2026-12-25-desk-design.md`): an illustrated desk by day, and by night in dark mode, applied through the `dark` class on `<html>`. Light is the default for everyone, and dark applies only after the visitor toggles it, with the choice saved.
- **Images:** use `next/image`, with assets under `public/`. `wall`, `band`, `wood`, `wood-top`, and `wood-edge` must equal the colors in `public/images/desk/*.svg`.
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

## Recommended skills
Names usually have no plugin prefix; your tool may show one. If a skill is missing,
tell the user once, then work without it. Never install it.
- `frontend-design`: when changing the look or layout of a section
- `web-design-guidelines`: when reviewing a UI change
- `accessibility-review`: when changing colors, navigation, or interaction
- `react-best-practices`: when writing or refactoring components
- `humanizer`: when editing site or README text, without changing any fact

## Verify
How to see a change work, beyond the tests. Never use production or real user data.
- Page: `npm run build`, then `npm run start -- -p 3111`, and open http://localhost:3111 at
  375px and 1440px. No sideways scroll and no console warnings or errors.
- Theme: clear the site's localStorage and reload. The page is light, and the toggle
  switches it to dark.
- Links: all eight nav anchors exist, and both resume links return 200.
- Needs the user: Safari and Firefox, the live site, and the RoofWatt demo

## Code Review Rules
- Reviewing: report what the change breaks or makes worse, such as wrong results, lost data,
  security problems, or a broken rule of this file. Give the file and line, and how it goes
  wrong. Leave out style. "No findings" is a good answer. Edit nothing unless the user asks.
- Answering a review: check each finding against the code first, whoever wrote it. Fix what
  holds, and say which findings you reject and why. Put what stays open under Next steps in
  the handoff.
- Always check, in this project: a claim that neither the resume nor the owner supports,
  especially about VinSmart; sepsis results shown without their limitations; and
  `dung-le-resume.pdf` no longer matching `DungLe_Resume.pdf`

## Session protocol
- Helper agents: you are a helper if your task text says so, or if another agent, not
  the user, started you for one task. A session that the user opened is never a helper,
  even if another agent wrote the prompt. A helper does only its task and skips the rest
  of this protocol, except the limits on worktrees and personal notes. It ignores
  docs/.session/active, and does not edit docs/handoff.md, docs/handoffs/, docs/devlog/,
  or docs/decisions/. It does not commit, push, or switch branches unless its task says
  so. It ends with a report: files changed, tests run, what it saw work, design choices,
  and what is unfinished.
- Using helpers: you own the handoff, devlog, and decision notes. Start the task text
  with "You are a helper agent. Do only this task. Skip the session-start steps, do not
  edit the handoff, devlog, or decision notes, do not commit, and report what you
  changed." While a helper may edit this checkout, nobody else edits it, you included.
  Check a helper's changes with `git diff` before relying on them, then record them in
  the handoff as your own.
- Handoff file: docs/handoff.md. But if docs/handoffs/<branch>.md exists for the current
  branch, with each `/` in the branch name written as `-`, this is a parallel task: use
  that file instead, stay within its Task section, and write the devlog to
  docs/devlog/YYYY-MM-DD-<branch>.md. Do not edit docs/handoff.md, CHANGELOG.md, or
  AGENTS.md: put what they need under "For the merge" in the task handoff.
- Session start: read the handoff and run `git status`. Check whether the handoff is
  stale: `status: in progress`, a different branch, or commits made after it (the
  start-session skill has the commands). If docs/.session/active names another agent
  working in this folder, ask the user before editing anything. Then summarize the
  current state in 3 bullets before working.
- Milestones: after each finished step, and before each commit, briefly update the
  handoff in place: `status: in progress`, the other frontmatter fields, Done this
  session, Modified / uncommitted files (as they will be after the commit), Test/build
  status, and Next steps. No devlog entry yet. Pushing, merging, tagging, and releasing
  are not milestones.
- Verify, if this file has a Verify section: before you call a change in behavior done,
  see it work, as that section says. Never use production or real user data for that.
  In the handoff, "Verified" is only for what you ran and saw work yourself, after its
  last change, with what you saw. A test or a helper's report is not enough. List every
  other changed behavior under "Not verified", with the reason, and keep earlier entries
  there until someone has verified them. This never blocks a handoff.
- Never write push, pull request, CI, tag, or release status into the handoff: git and
  GitHub already have it. If a failure needs a fix, list the fix under Next steps,
  naming the failing test or file. If a next step depends on a push or release, add a
  check, such as "Release v1.2, unless `git tag` already lists it".
- Design choices: add a note to docs/decisions/ from docs/decisions/_template.md.
- Session end (when the user says "wrap up"): overwrite the handoff with
  `status: wrapped up`, describing the repo as it will be after the suggested commit.
  Write docs/devlog/YYYY-MM-DD.md from the template (append a new section if the file
  exists), and suggest a git commit message. If the session before yours was not wrapped
  up, say in the devlog what it did, and name its agent. For a release, wrap up first and
  include these files in the release commit.
- Never put session state in AGENTS.md. Do not edit docs/personal-notes.md.
- Only one agent edits a checkout at a time. Agents or helpers that edit in parallel each
  have their own worktree and branch. Do not switch branches in a task worktree, and do
  not change another task's worktree unless the user asks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
