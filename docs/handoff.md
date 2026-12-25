---
updated: 2026-12-25 01:53
last_agent: Claude Code
status: wrapped up
branch: main
commit: 23d9981
---

# Handoff

Goals: [[project-brief]]. Owner decisions: [[2026-11-24-paper-first-redesign]], [[2026-12-21-resumes-and-site-content]], [[2026-12-22-roles-projects-skills]]. Earlier work: [[before-2026-12-25]].

## Current objective
Keep the site, the resumes, and the profile README (`DungLe-304/DungLe-304`) consistent for Summer 2027 applications: health data research first, then data analyst, data science, and data engineering internships. No feature work is in progress.

## Done this session
- `AGENTS.md`: removed Part 2 and added the Session protocol, and the owner-approved Recommended skills, Verify, and Code Review Rules sections. Part 1 changed only in its intro, one link, the `docs/` lines of the directory list, and a pointer to `docs/decisions/`.
- `docs/decisions/`: a template and three notes with the owner decisions from Part 2.
- `docs/devlog/before-2026-12-25.md`: the Completed list from Part 2, unchanged. `docs/devlog/_template.md`: new.
- `docs/project-brief.md`, `docs/ideas.md`, and the uncommitted `docs/personal-notes.md`: new.
- `.gitignore`: ignores the personal notes and the Obsidian workspace files.
- `docs/devlog/2026-12-25.md`: added this session's entry.
- `.claude/agents/git-committer.md`: the commit trailer now names Claude Opus 5.6. The Codex counterpart signs as Codex and needs no change.

## Modified / uncommitted files
None. `docs/personal-notes.md` is ignored by git on purpose.

## Test/build status
- Tests: there is no test runner. `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass with no warnings.
- Verified (Chromium only, local production build): the page has no sideways scroll at 375px and 1440px, all eight nav anchors exist, the theme toggle works and light is the default without a saved choice, both resume links return 200, and there are no console warnings or errors. No site code changed this session.
- Verified by the session before this one: the Coding Agent Teamwork card at both widths and in both themes, "View diagram", and the live files against the owner's files by SHA-256.
- Not verified:
  - The site in Safari and Firefox, especially the `::details-content` accordion animation in Experience. Only the owner can check this for now.
  - The updated `git-committer` agent. It has not been run since its trailer changed.
  - How `docs/` looks and links as a vault in Obsidian. No agent has opened it there.

## Blockers and known issues
- `roofwatt.streamlit.app` sleeps without visitors and then shows a wake-up button. It was asleep on 2026-12-22 and was not checked this session.
- The blue backdrop of `public/images/avatar.jpg` clashes with the cream theme.
- `Project.problem` in `src/content/resume.ts` is not displayed by any component.
- Earlier commits still contain the removed VinSmart claims and old resume PDFs. History is not to be rewritten.
- LinkedIn returns 999 to automated link checks. The owner treats that as passing.
- `pdftotext` is not installed on the owner's Mac, so a scan that uses it finds nothing and looks clean. Extract the text with macOS PDFKit (Swift), and confirm that the output is not empty.

## Next steps
1. Owner: open the live site in Safari and Firefox, and expand a few Experience entries.
2. Owner: send one or two sentences on "why medicine", and decide whether to show the resume's coursework on the site. An agent then adds the text to `src/content/resume.ts` and the profile README.
3. Owner: wake the RoofWatt demo before sending applications.
4. Owner, optional: provide a portrait with a neutral or removed background for `public/images/avatar.jpg`.
