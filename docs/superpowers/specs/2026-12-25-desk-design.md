# Portfolio redesign: "The desk"

Status: approach picked by the owner on 2026-12-25 from two clickable mockups. Replaces the look and page order of `2026-11-24-blend-design.md`. The positioning in `2026-12-18-health-research-positioning-design.md` still applies.

## Why
The owner redid the GitHub profile README around an illustrated desk scene and wants the portfolio to match it, inspired by [minhbpham.com](https://minhbpham.com/). The old page was accurate but read like a report, with little to look at or try.

## Goals
- The first screen shows who Tony is, what Tony is looking for, both resumes, and something worth clicking.
- Health data research stays the main story, with its limits next to its results.
- The site and the README look like one person's work.

## Non-goals and anti-goals
- No copy of the reference site: no purple dark theme, SQL playground, visitor counter, or coding stats.
- No new claims. Every number is in the resume or on the old page.
- No new runtime dependencies.

## Approaches
| Approach | Trade-off | Outcome |
| --- | --- | --- |
| **A. The desk** | The README picture becomes the home page, with day and night. Warm, readable, and unlike the reference | **Picked** |
| B. The blueprint | The same scene as cyan line art on navy. Closer to the reference, dark only | Not picked |
| A by day, B by night | Loses the night scene the owner already approved | Not picked |

## Page
Each section takes an object or a surface from the desk.

| Section | Ground | What it does |
| --- | --- | --- |
| Hero | Wall, wood | Tagline, intro, resumes, and the scene. Objects link to the work they stand for. The round light switches day and night, and the orb opens prepared questions |
| Experience | Wall | Date and role rows. The internship leads with three numbers, and its resume bullets are in a `<details>` |
| Research | Monitor (dark) | 100-dot grids for septic patients caught and false alerts. The visitor switches the hospital and the model. AUROC chart, findings, method, and limits follow |
| Projects | Paper | Four cards with a data picture, a type filter, and the full method and results in a native `<details>` |
| Leadership, Education | Wall | Date and role rows, as in Experience |
| Skills | Paper | Five books stacked on a shelf, with the skills printed on the spines |
| Honors | Paper | Framed pictures on a shelf that open full size |
| Contact | Wall, wood | The three robots pass a note |

Dots are rounded to whole patients, and the exact percentage is always printed beside them.

## Tokens
CSS variables in `src/styles/globals.css`, exposed in `tailwind.config.ts`. `wall`, `band`, `wood`, `wood-top`, and `wood-edge` must equal the colors in `public/images/desk/*.svg`, because the wall and the wood run on past the picture. The `.screen` class redefines the text and surface tokens for the dark research band, so any component works inside it.

Display type is Gabarito, and text is Geist. Accent is the red of the first robot.

## Constraints
- Content is readable without JavaScript and in print: filters only hide after a click, and all `<details>` open for print.
- WCAG AA text contrast, visible focus, reduced motion respected.
- These links keep working: `/documents/DungLe_Resume.pdf`, `/documents/dung-le-resume.pdf`, `/documents/DungLe_Resume_HealthcareResearch.pdf`, all eight section anchors, and the project anchors such as `#coding-agent-teamwork`.
- The first screen has no photo. The owner's photo is in Contact, beside "Pass me a note", and above it below 640px.
- On phones the navbar is a floating card, and its menu is a second card below it.
- On phones the scene is 820px wide, starts centered, and scrolls sideways inside its own frame.

## Pictures
`public/images/desk/` and `public/images/projects/*-card-*.svg` are generated from the README's picture script by `build_site_assets.py`. Both scripts are in the owner's project files, under `github-readme/` and `portfolio-redesign/`.

## Open
- One or two sentences from the owner on why health data.
