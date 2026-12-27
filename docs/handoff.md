---
updated: 2026-12-26 22:00
last_agent: Claude Code
status: in progress
branch: claude/project-thread-ndq3nh
commit: d139fe0
---

# Handoff

Goals: [[project-brief]]. Design: [[2026-12-25-desk-design]]. Owner decisions: [[2026-12-25-desk-redesign]], [[2026-12-21-resumes-and-site-content]], [[2026-12-22-roles-projects-skills]]. Earlier work: [[before-2026-12-25]].

## Current objective
The site is redesigned as "The desk", the direction the owner picked from two mockups, to match the profile README (`DungLe-304/DungLe-304`). The owner approved the result on 2026-12-25. Nothing is left to build unless the owner asks.

## Done this session
- Every section, the navbar, the footer, the theme colors, the fonts, the icon, and the Open Graph image are redesigned. Page order since 2026-12-26, when the owner moved Experience to the top: Experience, Research, Projects, Leadership, Education, Skills, Honors, Contact. The menu and the command menu list them in this order, and Leadership now has a full-size heading.
- New: the clickable desk with prepared questions, the hospital and model switch in Research, the project filter, and a data picture on each project card.
- `src/content/resume.ts`: shorter summaries and the new intro. The five VinSmart bullets from the resume are word for word as before, except that the error analysis bullet now also names Power BI, which the owner confirmed on 2026-12-26 (Tableau was not used there). On 2026-12-26 the owner asked for Azure back, and then said what the work was, so there is a sixth bullet: "Worked with Azure Blob Storage in the team's data workflows: downloaded call recordings and data, read and analyzed them in Python, and uploaded the results back." Both resumes have a one-line version of it and list Azure Blob Storage in their skills, and so does Skills on the site. The three PDFs in `public/documents/` are the new versions, each one page, with Technical Skills as the last section, as the owner asked.
- Deleted with the owner's approval, because nothing in the site uses them: `SectionGlyph.tsx`, `SkillGrid.tsx`, `Reveal.tsx` and its styles, the Newsreader fonts and their license, `avatar.jpg`, `sepsis-auroc.png`, `logos/vinsmart-future.jpg`, both certificate PDFs, and `google-gemini.jpg`. They remain in git history.
- Navbar (`src/components/layout/Navbar.tsx`): on phones it is now a floating card, and the menu opens as a second card below it. The owner saw the page show behind the status bar in Safari on an iPhone, above the full-width bar. Two fixes that covered that area worked only with the site in dark mode. The iPhone was in dark appearance. From 768px up, the bar is as before. The card has no shadow in dark mode, where it looked like a glow.
- The owner's new photo is in Contact, "Pass me a note" (`public/images/portrait.jpg`, `src/components/sections/Contact.tsx`). It was beside the intro first, and the owner then moved it. It is cropped to leave out another person and a bag, and not retouched.
- New headline, chosen by the owner: "Essentially, all models are wrong. I look for the useful ones." (`tagline` in `src/content/resume.ts`). It also shows on the Open Graph image.
- `AGENTS.md`, the project brief, and the ideas list match the new design.

## Modified / uncommitted files
None. `docs/personal-notes.md` is ignored by git on purpose.

## Test/build status
- Tests: there is no test runner. `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass with no warnings.
- Verified (Chromium, local production build, unless a line says otherwise):
  - No sideways scroll from 320px to 1920px, and no console warnings or errors at 375px and 1440px in both themes.
  - axe-core finds no WCAG A or AA problem at 375px and 1440px in both themes, with every accordion open.
  - The page in the new order at 320, 393, 768, and 1440px in both themes. The Experience, Research, and Leadership links stop below the navbar.
  - All eight anchors, all project anchors, and the three resume PDFs work.
  - In WebKitGTK at 393px: the first screen, the floating navbar after scrolling, the search dialog, and the theme switch.
  - The floating navbar and its menu at 393px in both themes, on a page with the navbar pushed down 59px to stand in for the status bar. A menu link closes the menu and stops below the navbar.
  - By the owner, in Safari on an iPhone in dark appearance: the floating navbar shows whole in both themes. Page content still scrolls behind the status bar there, and the owner accepted that. The screenshots are from before the dark-mode shadow was removed.
  - The headline at 320, 393, 768, 1024, and 1440px in both themes, and on the Open Graph image. The photo in Contact at the same widths and at 640px, in both themes.
  - Light is the default. The round light on the desk switches the theme and saves the choice.
  - The internship list opens at 375px and 1440px in both themes, and its last bullet is the Azure one.
  - The Research switch shows 58.3/25.0, 82.0/26.5, and 88.5/47.9 for the three states tried, as in the table below it.
  - The project filter, a desk link to a card the filter had hidden, the prepared questions, the honors pictures, and the command menu.
  - For print, all accordions open and all project cards show after a filter was used. Without JavaScript, the first screen shows.
- Not verified:
  - The site in Firefox, and in Safari on a Mac. No agent has checked it there.
  - The dark-mode navbar without its shadow, on a real iPhone. It was seen in Chromium and WebKitGTK.
  - The updated `git-committer` agent. It has not been run since its trailer changed.
  - How `docs/` looks and links as a vault in Obsidian. No agent has opened it there.

## Blockers and known issues
- The old mockup in `docs/superpowers/mockups/` no longer shows its portrait and font, because those files were deleted.
- `roofwatt.streamlit.app` sleeps without visitors and then shows a wake-up button. It was not checked this session.
- Earlier commits still contain the removed VinSmart claims and old resume PDFs. History is not to be rewritten.
- LinkedIn returns 999 to automated link checks. The owner treats that as passing.
- `pdftotext` is not installed on the owner's Mac, so a scan that uses it finds nothing and looks clean. Extract the text with macOS PDFKit (Swift), and confirm that the output is not empty.

## Next steps
1. Owner, optional: send one or two sentences on why health data. An agent then adds them to `src/content/resume.ts`.
2. Owner: wake the RoofWatt demo before sending applications.
