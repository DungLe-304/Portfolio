---
date: 2026-12-25
status: accepted
---

# The desk redesign

## Context
The owner asked for a full redesign inspired by minhbpham.com and fitted to them, after redoing the profile README around an illustrated desk. Details: [[2026-12-25-desk-design]].

## Options considered
- A. The desk: the README scene as a clickable home page, with day and night.
- B. The blueprint: the same scene as line art on navy, dark only.
- A by day and B by night.

## Decision
A. The desk. It replaces the look and page order of [[2026-11-24-paper-first-redesign]]. Light by default, with dark only after the visitor chooses it, still holds.

## Reasoning
The owner's pick. It was recommended because it matches the README the owner likes, is easy to read for professors and recruiters, and does not look like the reference site.

## Consequences
- Projects came before Experience at first, with Leadership and Education under it. On 2026-12-26 the owner moved Experience to the top, right under the first screen. Leadership and Education stay after Projects.
- The desk colors in `src/styles/globals.css` must match `public/images/desk/*.svg`.
- When the README picture changes, rebuild the site's pictures too.
- The ID photo was deleted. On 2026-12-25 the owner sent a natural one, the same as on LinkedIn, and first chose the place beside the intro. After seeing both, the owner moved it to Contact, and it shows only there.
- The owner also approved deleting the unused certificate files, including the Google Gemini ones that [[2026-11-23-portfolio-redesign-design]] had kept.
- On phones the navbar floats instead of filling the width. Safari on the owner's iPhone, in dark appearance with the site in light mode, would not color or cover the area behind the status bar, so a full-width bar looked cut off.
- The headline is "Essentially, all models are wrong. I look for the useful ones." It plays on a line by the statistician George Box, in the owner's own voice. The owner chose it over quoting Box or Sherlock Holmes, and over the first headline, "It works on my data. Let me check it on yours.", which could puzzle non-technical readers. The profile README uses the same line, so change both together.
