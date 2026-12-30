# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, in this order:

1. **Recruiters and hiring managers** screening Sakchote for software engineering roles. They skim the home page for a minute or two and decide whether to move forward.
2. **Engineers interviewing him**, who open project and experience detail pages to judge technical depth before or during an interview.

## Product Purpose

sakchote.com is Sakchote Khemmarach's personal portfolio. It presents his experience, projects, awards and education.

Success, in priority order:

1. The visitor decides he is worth a call: they reach out through the contact section or download the resume.
2. The visitor trusts his technical depth after reading a case study.

## Positioning

A student engineer with real production work to show: two internships (Agoda, Omise), a lead backend role on an AI exam grading platform at Chulalongkorn University Language Institute, a co-authored IEEE TALE 2025 paper, and a self-run Kubernetes platform at home that hosts this site.

## Operating Context

- The home page is a single scrolling page with sections for About, Experience, Education, Projects, Awards and Certifications, and Contact, plus a header nav and a resume PDF link.
- Each experience, project, award and education entry has its own detail page, written as a short case study with highlights and technologies.
- Recruiters typically arrive from a resume or application link; engineers arrive from the same link with more time.

## Capabilities and Constraints

- **Content lives in data files.** Everything is driven by the TypeScript files in `data/`. No CMS and no database.
- **Fast, mostly static pages.** Next.js 15 with React 19 and Tailwind 4, statically generated detail routes, deployed as a container to a self-hosted Kubernetes cluster behind a CDN.
- **Employer confidentiality.** No internal product names, production figures or unreleased details from Agoda or Omise. Agoda production numbers need manager confirmation before publishing; "zero downtime" is not a claim the data supports.
- Undecided: whether the current visual identity is a binding commitment. It was not confirmed as one.

## Evidence on Hand

- Experience, project, award, education, certification and skills content in `data/*.ts`.
- Resume PDF at `/resume.pdf`.
- The Agoda and Omise entries have no hero images yet; do not invent screenshots of internal tools.
- No testimonials or references exist; do not fabricate them.

## Product Principles

1. The recruiter skim comes first: the strongest evidence must be reachable without scrolling far or clicking through.
2. Depth is one click away, for the engineer who wants proof.
3. Every claim is real and publishable; when in doubt about confidentiality, leave it out.
4. Adding or editing content should only ever require touching a data file.
