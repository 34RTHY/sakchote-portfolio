---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/experience/[slug]/page.tsx","app/projects/[slug]/page.tsx"]
---

# Surface brief: portfolio (home and detail pages)

Scope: `app/page.tsx` and the experience, project, award and education detail routes. Visitor mode: Experience, with a recruiter skim as the first job.

Audience and job: recruiters decide in a minute whether to call; interviewing engineers read case studies for depth. Action: download the resume or make contact. Proof: Agoda, Omise, CULI, IEEE TALE 2025, the self-hosted cluster. Constraints: content only from `data/`, static pages, employer confidentiality, section order About, Experience, Education, Projects, Awards, Contact, content readable without JavaScript.

Unresolved: persona themes are a future feature; only the variant switch and one alternate variant ship now.

## Direction contract

THESIS: Sakchote is documented the way an engineer documents a part worth specifying: an electronic component datasheet. It refuses the dark hero with tagline, two buttons and a card row.

OWN-WORLD: a modern datasheet. White page, near-black ink, one crimson manufacturer colour (#D0122F) for the header band, number chips, links and actions, and a highlighter yellow (#FFD84D) for the reading-progress bar, text selection and one marker swipe. Hairline-ruled open tables with a strong rule under the head; numbered sections, tables and figures. Soft geometry: pill buttons and chips, 16px plates and cards. One family, Archivo: heavy mixed-case display (wdth 104) for headings, condensed capitals (wdth 62) only for printed marks such as the part number and revision letters, normal width for reading at 17px. Revised 2026-12-07 on the user's direction: "more animation, more fun, easier to read, this looks kinda old, make it fun and a little modern".

STORY: the visitor sees who this is and where he has worked in the first screen, believes it because the facts sit in tables rather than slogans, and takes the resume or contacts him.

FIRST VIEWPORT: crimson document band with name mark, contents links and revision (the revision letter is read off Table 1, where each role is one revision); the full name as the part title at about 6rem; a one-line description under a heavy rule; a Features list on the left and a Device summary table on the right naming Agoda, Omise and CULI; Resume and Contact as the two ordering actions under Features.

FORM: datasheet, position 1 on the re-roll list, chosen by the user's delegation to Impeccable's pick. seed:3ddbf4d0aa52b5d6. Signature interaction: the persona switch re-skins the document in place. It sits at the close of section 1, where the old /uses easter egg was (the user asked for the easter egg to become the persona switch), with a compact copy in the footer. Motion grammar: the name drops in letter by letter on load; a live oscilloscope trace under the name runs continuously and follows the pointer (frequency by x, amplitude by y) with a CH1 readout; section rules draw and number chips pop as they scroll into view; content rises into view (scroll-driven, CSS only, visible without support); a reading-progress bar fills under the band; rows tint and nudge, figures lift, arrows travel on hover; the persona switch spreads the new theme out from the click point. Springy overshoot is reserved for the playful moments; hovers use exponential ease-out; everything stops under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
