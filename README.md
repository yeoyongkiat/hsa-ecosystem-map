# HSA Ecosystem Map

An interactive map of Singapore's health-product development and access
pathways — the regulatory journey a health product travels from discovery to
patients, the company milestones along the way, and the ecosystem of partners
at each stage.

Jointly developed by the **Partnerships & Ecosystem Development (PED)** and the
**AI Enablement Office (AEO)** at the Health Sciences Authority (HSA).

## Stack

- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS v4** — design tokens in `app/globals.css`
- No backend — content is static data; user edits persist to the browser's
  `localStorage`.

## Design system

Brand palette sampled from the official HSA logo. Deliberately restrained: one
primary, one accent, a neutral slate ramp, and white — no per-category colour
coding.

| Token      | Hex       | Use                     |
| ---------- | --------- | ----------------------- |
| `hsa-600`  | `#0044AD` | Primary blue            |
| `gold-400` | `#FBAD0F` | Accent (used sparingly) |
| `slate-*`  | —         | Neutral text / surfaces |

## Pages

- **Landing** (`/`) — title and entry point into the pathways.
- **Pathways** (`/pathways`) — the eight health-product categories, grouped into
  three pathway types plus tobacco's licensing regime. Therapeutic Products is
  live; the others are placeholders.
- **Therapeutic Products** (`/pathways/therapeutic-products`) — the full
  ecosystem map (an interactive swim-lane).

## The Therapeutic Products map

Eight lifecycle stages (R&D → Pre-clinical → Clinical Trials → Manufacturing →
Regulatory → HTA & Reimbursement → Procurement → Adoption), each with a
**Milestone** row and a **Key stakeholders** row.

Interactions:

- **Focus a stage** — click a header to isolate one stage in a readable panel;
  the others fade. "Show all stages" returns to the swim-lane.
- **Show / hide details** — collapse to just milestone titles and stakeholder
  names, or expand to full detail.
- **Auto cross-cutting** — any stakeholder whose name recurs across *consecutive*
  stages is automatically merged into a single bar spanning those stages (e.g.
  the early-stage investors, or CDA across procurement + post-market). No
  separate cross-cutting list is maintained; bars are derived by
  `deriveCrossCutting()` in `lib/therapeutics.ts` and packed into
  non-overlapping lanes.
- **Edit** — add / delete / rename milestone detail points and stakeholders, and
  edit their text. Changes save to `localStorage` (this browser only) and can be
  reverted with **Reset**.

## Structure

```
app/
  page.tsx                     Landing
  pathways/page.tsx            The 8 product-category board
  pathways/[slug]/page.tsx     Category detail — Therapeutic Products map;
                               other categories show a "coming soon" placeholder
components/
  site-header.tsx / site-footer.tsx
  category-card.tsx            One of the 8 category cards
  therapeutics-map.tsx         The Therapeutic Products swim-lane + editor
lib/
  categories.ts                The 8 categories + pathway families
  therapeutics.ts              Stage data + cross-cutting derivation
public/hsa-logo.png            Official HSA logo
```

## Develop

```bash
npm install
npm run dev -- --hostname localhost   # use localhost, not 127.0.0.1 (Next 16 hydration)
npm run build
```

Adding another category's map: add its data under `lib/`, build a map component
like `therapeutics-map.tsx`, wire it into `app/pathways/[slug]/page.tsx`, and set
`available: true` in `lib/categories.ts`.

## Note on source material

This map was synthesised from an internal HSA working deck ("Health Product
Journey"). That source document is **not** included in this repository. The
pathway content here is illustrative and non-exhaustive — refer to official HSA
guidance for regulatory decisions.
