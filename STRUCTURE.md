# Dr Kaja Kowalczewska — Website Structure

Status: proposal, pre-build.

Sources analysed:
- Wireframe prototype: https://excited-osprey-509553.framer.app
- Earlier attempt: https://kaja.framer.website

The wireframe sets the visual direction. The earlier attempt sets the data
model, which is substantially better developed and is what most of this
document now follows.

---

## 1. What this site actually is

Three collections plus editorial prose. Everything is either:

- a **Project**, 7 entries, each with rich grant metadata and a detail page
- a **Publication**, 18 entries in the wireframe, 10 in the earlier attempt
- a **Media item**, a news link with an image, title, description and URL
- or static prose: hero, expertise essays, bio, contact

The admin is an editor for those three tables plus a small set of prose fields.

## 2. Site map

```
/                      Home             hero, positions, current work,
                                        3 expertise cards, contact CTA
/expertise             Expertise        intro + 3 anchored areas, each with
                                        related projects
/projects              Projects         grid, filtered by expertise area
/projects/[slug]       Project detail   narrative sections + grant metadata
/publications          Publications     list, filtered by expertise area,
                                        plus year and type
/media                 Media            news links: image, title, description, URL
/about                 About            bio, education, awards, teaching,
                                        collaborations, CV download
/contact               Contact          email, profiles, working languages
/admin                 Admin            login-gated editor
```

Expertise stays one long page with three anchors. The sections are essays, not
database rows, and splitting them would leave three thin pages behind.

## 3. Content model

### ExpertiseArea

`id, slug, title, order, hook, cardSummary, lead, body, published`

Three entries, in a single fixed order used everywhere: Autonomous Warfare,
Digital Justice, Civil Society and Justice for Victims.

Four text levels, following Kaja's own Expertise document:

- `hook` the question-style opening line on the homepage card
- `cardSummary` the second line on the homepage card
- `lead` the short framing paragraph on the expertise page
- `body` the full essay

### Project

Core:
`id, slug, title, acronym, summary, projectType, yearStart, yearEnd, status,
image, externalUrl, featured, order, published, expertiseAreas[]`

Narrative, each optional and hidden when empty:
`overview, researchDesign, role, team, outputs`

`outputs` is one selected output per line, rendered as a list.

`team` is one line of text; a name can be linked to a personal page with
`[Name](https://…)`.

Grant metadata, each optional and hidden when empty:
`funder, programme, referenceNumber, hostInstitution, secondment,
projectLead, totalBudget`

`projectType` is a fixed vocabulary: academic research project, applied legal
and policy research, civil society and public engagement project.

The acronym matters. FVTV, DIGDEM, ARMADA, OPUS, ETIUDA, PRELUDIUM and 5 Ton
are how the expertise page and the project cards refer to each project, so it
is a first-class field, not a nickname.

### Publication

`id, title, authors, venue, year, type, language, doi, url, openAccess,
abstract, featured, order, published, expertiseAreas[]`

`type` = journal article | book | book chapter | report | conference paper
`language` = EN | PL | FR

The earlier attempt already exposes a "Read" link per entry, which is `url`.
It does not carry venue, type, or DOI. The wireframe carries venue but no tags.
The model above is the union of both, which is what the page needs.

### MediaItem

News about Kaja. Each entry is a link out to a piece published elsewhere.

Core: `id, title, description, url, image, imageAlt`

Details: `outlet, date, type, language, order, published`

Homepage press strip, separate and optional: `outletLogo, featuredLogo`

`type` = press mention | interview | podcast | panel | lecture

Only the title is required. The card carries the image, the title, the
description and the link, and the whole card is clickable when a link is set.
The outlet logo is a different image from the item image, used only by the row
of logos on the homepage.

### Position

`id, title, institution, order`

Two entries today: Marie Skłodowska-Curie Postdoctoral Fellow at Queen's
University Belfast, and Assistant Professor at the University of Wrocław. The
earlier attempt shows these in the header and footer of every page. They change
with each appointment, so they belong in the database.

### PageContent

Key-value prose blocks for non-collection copy, edited as one small form per
page. Includes a `metaTitle` and `metaDescription` per page.

### SiteSettings

`displayName, tagline, email, orcidUrl, researchGateUrl, linkedInUrl,
workingLanguages, cvFile, footerText`

### AdminUser

`id, username, passwordHash, lastLogin`. Single row, no public signup.

## 4. How everything links together

Three many-to-many relations, all editable from either side in the admin:

- **Expertise area** tags projects, publications and media items
- **Project to publication** records which publications came out of which
  project
- **Project to media item** records which news pieces concern which project

Ticking a publication inside a project is the same edit as ticking that project
inside the publication. Whichever side is more convenient at the time is the
right one to use.

With the relations in place, these populate themselves:

- the expertise page lists its own projects and publications
- project pages list their publications and press coverage
- publication rows show the projects they came out of
- the projects, publications and media pages all get area filters
- the homepage can pull current work by area

Kaja tags an entry once when adding it and never maintains a cross-reference.

Two publications in the earlier attempt carry no tags at all, so they vanish
from every filtered view. The admin should warn on save when a project or
publication has no expertise area.

## 5. Admin section

Screens:

1. **Login** — username and password, rate limited
2. **Dashboard** — counts, recently edited, quick add, untagged-item warnings
3. **Projects** — list, reorder, add, edit, delete, feature toggle
4. **Publications** — list, filter, add, edit, delete
5. **Media** — list, add, edit, delete, logo upload
6. **Expertise** — edit the three areas
7. **Positions** — add, edit, reorder, remove
8. **Pages** — prose and SEO fields, grouped by page
9. **Photos** — a separate photo for Home, About and Contact
10. **Settings** — contact details, links, CV upload

Rules:

- draft versus published on every collection
- delete confirms and names the item
- featured on homepage capped at 3 projects and 5 publications
- optional project fields are simply left blank and disappear from the page
- images and the CV go to object storage, never the app filesystem
- the admin UI is plain and legible, not wireframe styled

Auth: argon2 password hash, httpOnly session cookie, CSRF protection on writes,
login rate limiting. No email password reset in v1.

## 6. Stack

- Next.js App Router, TypeScript, Tailwind
- Postgres on Neon, via Prisma
- A signed session cookie rather than Auth.js, since there is one account
- Vercel Blob for images and the CV
- Vercel Hobby for hosting

## 7. Visual design

The palette and typography come from the design prototype.

| Token | Value | Used for |
| --- | --- | --- |
| Teal | `#0c4b51` | Page and section headings, the wordmark, the current nav item, the dark bands |
| Ink | `#191716` | Body text and individual item titles |
| Ink muted | `#4a4745` | Long prose |
| Ink faint | `#6e6a67` | Small metadata lines |
| Rose | `#a01059` | Anything clickable, and nothing else |
| Plum | `#641345` | The hover state of a link, and the filled button hover |
| Ivory | `#faf8f6` | The one section tint |
| Line | `#e4e0dc` | Hairlines |

Two colours were removed along the way and the reasoning is worth keeping.

The prototype's turquoise family went first. It made the site read as two
identities sharing a layout, its lightest tone failed contrast, and its only
job was marking the current nav item.

Pink went second, and for a stronger reason: Kaja's own feedback on the
prototype was that it looked too pink. Measuring the palette showed why. Nine
of ten tokens sat in the pink hue band, including every grey and the body text
itself, so the pink was not an accent but an overall cast. The greys, hairlines
and tint became neutral, and the headings moved from plum to the deep teal that
was already in her palette. Pink now survives only where something can be
clicked.

Every foreground and background pair clears 4.5:1, the WCAG AA threshold for
normal text. The faint tone over the ivory tint is the tightest at 5.06:1, so
darken it rather than lighten it if the palette is revisited.

EB Garamond sets every heading, Inter sets everything else. Body text is set at
17px with loose leading, because the pages carry long legal prose.

Colour is used sparingly on purpose. Magenta means the thing is clickable and
nothing else. Metadata is plain grey text separated by middots rather than
coloured pills, venues are set in italic serif, and pages are divided by
hairline rules rather than bordered cards. Section labels inside a page are
small letterspaced capitals in ink, one clear step below the serif title, so a
project page reads as a document rather than a set of equal headings.

Filter chips are the one remaining pill, because they are controls.

All of it lives in the token block at the top of `app/globals.css`, so a change
of palette stays a change to that block. The admin deliberately does not use
these tokens: it stays plain and neutral so it reads as a tool.

## 8. Decisions taken

- **Language: English only.** Publication titles keep their original Polish or
  French wording as data. No switcher, no localised routes.
- **Admin: custom, built on Next.js.** No third party CMS.
- **Project detail pages: yes.** Publications and media stay list-only and link
  out.
- **Contact stays in the navigation.** Both prototypes keep it there.

## 9. Still open, with a recommendation

1. **News or Updates feed?** Recommendation: no. It reads as abandoned the
   moment it is not maintained.
2. **Teaching and Talks.** Recommendation: a section inside About for now.
3. **Privacy notice.** Recommendation: no contact form and no analytics in v1,
   which avoids the question entirely.
4. **Publications: settled.** Kaja's Publications document curates 14, grouped
   by expertise area, with a note that the full list is available on request.
   The site follows that document. Four items that appeared in the wireframe
   but not in her list are preserved under the relevant projects' selected
   outputs.
5. **Hosting and domain.** Vercel plus managed Postgres. Domain to confirm.

## 10. Build status

Built:

1. Scaffold, design tokens, wireframe component set
2. Prisma schema, seeded with the real content from both prototypes
3. Public pages reading from the database
4. Auth and the admin shell
5. Admin editors: projects, publications, media, expertise, positions, page
   text, settings
6. Image and CV upload
7. Filters and per-page SEO metadata

8. Postgres, Vercel Blob uploads, database-backed login lockout, deploy
   configuration

Remaining:

9. Push to GitHub, import to Vercel, provision Neon and Blob, seed once

## 11. What the two prototypes each get right

From the earlier attempt, keep:

- expertise tags as real filters on projects and publications
- the full grant metadata block on project detail pages
- project acronyms as a first-class field
- the four named narrative sections on a project page
- current positions shown in the header and footer
- per-page SEO titles

From the wireframe, keep:

- the black and white visual direction
- the Media page and the press logo strip
- the fuller publications list with venue and year
- the stronger homepage sequence

## 12. Issues to fix

- The wireframe's browser title and footer read "Kowaczeska" while the hero
  reads "Kowalczewska". The second is correct.
- The About page repeats the Expertise page's research focus almost verbatim in
  both prototypes. About should cover the person and credentials, Expertise the
  work.
- The earlier attempt's project detail pages carry the browser title "My Framer
  Site". Every detail page needs its own metadata.
- The expertise areas appear in a different order on different pages. Use one
  ordered vocabulary.
- Two publications carry no expertise tag and so disappear from filtered views.
- No CV download anywhere in either prototype.
