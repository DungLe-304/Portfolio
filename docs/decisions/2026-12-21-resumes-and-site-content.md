---
date: 2026-12-21
status: accepted
---

# Resumes and site content

## Context
The site offers two resumes and was matched to the owner's versions of 2026-12-21. The owner reviewed the remaining differences.

## Options considered
Not recorded.

## Decision
- The healthcare resume (`DungLe_Resume_HealthcareResearch.pdf`) is the primary download and the general resume (`DungLe_Resume.pdf`) is second.
- These reviewed differences stay: RoofWatt MW and CO₂ figures, the Supermarket project, and President's List are on the site but in neither resume. Coursework is in a resume but not on the site.

## Reasoning
The healthcare resume matches the main goal in [[2026-12-18-health-research-positioning-design]]. The reasons for keeping each difference were not recorded.

## Consequences
Standing rules from the same period:
- `dung-le-resume.pdf` is an unlinked copy of `DungLe_Resume.pdf` that keeps old links working. Update both together.
- The LaTeX source stays outside the repo, with the owner. The PDFs in `public/documents/` are compiled copies.
- VinSmart Future bullets match the resume word for word, except the Azure Blob Storage bullet. The owner confirmed that work and asked for it back on 2026-12-26. The resumes have a shorter version, so that each stays on one page. The owner cannot support the earlier claims about this role, so never restore them from git history. History is not to be rewritten.
- The supermarket data is not Walmart's, so the project is not called "Walmart". It credits its source tutorial.
- Whether to show coursework on the site is open again: see [[handoff]].
