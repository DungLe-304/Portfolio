---
updated: 2026-12-25 01:28
last_agent: Claude Code
status: wrapped up
branch: main
commit: dcb9ec6
---

# Handoff

This file replaces the session state in Part 2 of `AGENTS.md`. Part 2 still holds the owner decisions and the list of completed work, and nobody has moved them yet (see Next steps).

## Current objective
Keep the site, the resumes, and the profile README (`DungLe-304/DungLe-304`) consistent for Summer 2027 applications: health data research first, then data analyst, data science, and data engineering internships. No feature work is in progress.

## Done this session
- `src/content/resume.ts`: updated the `coding-agent-teamwork` project (approach, first result, "View diagram" link, image source, alt text, and height).
- `public/images/projects/coding-agent-teamwork-overview-v2.png`: new image. The previous file was deleted. Use a new file name for each new version, so that visitors do not see a cached image.
- `public/documents/DungLe_Resume.pdf` and `public/documents/dung-le-resume.pdf`: replaced with the owner's new general resume. The two files are identical and must be updated together.
- `AGENTS.md`: updated the notes about this project and the resume, as the owner asked.
- Profile README, in its own repo: updated the Coding Agent Teamwork row.
- `docs/handoff.md`, `docs/_handoff-template.md`, and `docs/devlog/`: created at wrap-up.

## Modified / uncommitted files
None.

## Test/build status
- Tests: there is no test runner. `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass with no warnings.
- Verified (Chromium only):
  - The Coding Agent Teamwork card looks right at 375px and 1440px in light and dark mode, with no console errors.
  - "View diagram" opens the new 2560x2524 image.
  - On the live site, the card shows the new text and image. The image and both general resume URLs match the owner's files by SHA-256.
- Not verified:
  - The site in Safari and Firefox, especially the `::details-content` accordion animation in Experience. Only the owner can check this for now.

## Blockers and known issues
- `roofwatt.streamlit.app` sleeps without visitors and then shows a wake-up button. It was asleep on 2026-12-22 and was not checked this session.
- The blue backdrop of `public/images/avatar.jpg` clashes with the cream theme.
- `Project.problem` in `src/content/resume.ts` is not displayed by any component.
- Other standing notes (link checks, PDF text checks, old claims in git history) are under Known Issues in `AGENTS.md`.

## Next steps
1. Owner: open the live site in Safari and Firefox, and expand a few Experience entries.
2. Owner: send one or two sentences on "why medicine", and decide whether to show the resume's coursework on the site. An agent then adds the text to `src/content/resume.ts` and the profile README.
3. Owner: wake the RoofWatt demo before sending applications.
4. Owner: decide whether to run the `project-setup` skill. It should move the session state out of Part 2 of `AGENTS.md` into `docs/`, so that there is only one handoff.
5. Owner, optional: provide a portrait with a neutral or removed background for `public/images/avatar.jpg`.
