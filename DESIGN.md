# Phaarvai Design System

One token set for the whole site. Tokens live as CSS variables in
`app/globals.css` (`:root`) and are exposed to Tailwind through the
`@theme inline` block in the same file. Do not hard-code colours, fonts or
radii in components; use the tokens.

## Typeface

- One neo-grotesk family: **Inter** (loaded in `app/globals.css`).
  `font-feature-settings: "cv02", "cv03", "cv04", "cv11"` on the body.
- Display headings: weight 800, tracking `-0.03em`, line-height `1.04`
  (`.heading-hero`).
- Section headings: weight 700, tracking tight (`-0.02em` class equivalent via
  Tailwind `tracking-tight`), line-height `1.15` (`.heading-section`).
- Body: 17px (`--text-body`), line-height `1.7` (`--leading-body`).
  Small body: 15px (`--text-body-sm`).
- Labels: 11px mono, uppercase, tracking `0.14em` (`.label-mono`). Mono is a
  label treatment only, never body copy.

## Spacing

- 4px base scale. All spacing uses Tailwind's default scale
  (1 unit = 0.25rem = 4px): 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128.
- Section rhythm: `.section-y` (96px / 128px) and `.section-y-tight`
  (80px / 112px). Card padding: `.card-pad` (28px / 32px),
  `.card-pad-sm` (20px / 24px).
- Fixed header height: `--site-nav-height: 5.25rem` (84px). Pages offset with
  `.page-shell`.

## Colour

Near-monochrome neutrals plus one accent. All values are HSL channels in
`:root` (shadcn convention).

| Token | Value | Use |
| --- | --- | --- |
| `--background` | `0 0% 99%` | Page background |
| `--foreground` | `0 0% 11%` | Body text, dark footer ground |
| `--card` | `0 0% 100%` | Card background |
| `--muted` | `0 0% 96%` | Subtle fills, alt sections |
| `--muted-foreground` | `0 0% 40%` | Secondary text (AA on white and on muted) |
| `--border` / `--input` | `0 0% 89%` | Hairlines, field borders |
| `--primary` (the one accent) | `21 90% 35%` | Links, primary buttons, verified marks, graph edges |
| `--primary-bright` | `26 96% 54%` | Decorative only: graph flow, marks on dark grounds. Never text |
| `--primary-foreground` | `0 0% 100%` | Text on the accent |
| `--ring` | same as `--primary` | Focus rings |
| `--secondary` | `0 0% 16%` | Dark neutral button variant |
| `--accent` | `0 0% 94%` | Hover fills (neutral, not a second colour) |
| `--destructive` | `0 72% 45%` | Errors only |

Rules:

- The accent is **machinery orange**, drawn from real factory tones: safety
  orange, rust, painted machine enamel. It is the only chromatic colour in
  the interface. Do not add blue, cyan, purple or pink tints, and never use
  dark glassmorphism or gradient mesh backgrounds; the site is light.
- `--primary` at 35% lightness gives white text on accent buttons about 6:1
  contrast. `--primary-bright` exists for the living graph edges and small
  decorative marks only; it fails text contrast and must never carry text.
- `--radius: 0.5rem` (8px). Radii derive from it (`--radius-sm/md/lg/xl`).

## Layout and imagery

- Vary the section rhythm. Do not build a page out of repeated rows of three
  or four equal cards. Mix editorial two-column blocks, numbered rows,
  timelines, checklists and one wide lead card, as the homepage does.
- Prefer real photography of factories and machines over illustration. The
  stock illustrations shipped with the old site (dark blue AI-rendered
  factories under `public/images/projects/`) are retired on the marketing
  pages: they are exactly the generic AI look this design replaces. Until
  real factory photography is available, the capability graph motif carries
  the visual weight.
- No dark hero. The hero is light, with the capability graph as the visual.

## Signature motif: the verified capability graph

XFactory's motif is a **capability graph**: machine nodes (lathe, machining
centre, press brake, and so on) drawn as small labelled cards, each carrying a
"Verified" mark in the accent, connected by plain lines to the work they can
take. It stands for the product itself: verified capability, matched to
requirements.

- Reference implementation: `src/components/CapabilityGraph.tsx` (inline SVG,
  server-rendered, with `<title>`/`<desc>` and `role="img"`).
- Nodes are rectangles with a machine name and a capability line; the verified
  mark is a small check in an accent circle. Edges are 1.5px lines in the
  border colour, turning accent on the matched path.
- The motif may be reused at small sizes in section headers and the footer,
  always in the same two colours (neutral + accent). No gradients, no glow.

## Motion

- Fluid, not stacked. Motion should feel like one continuous surface:
  micro-interactions at 150 to 250ms ease-out, and a small number of living
  elements that move on their own, above all the capability graph, whose
  matched edges carry a slow dash flow (`.capgraph-flow`).
- At most 2 to 3 scroll-triggered scenes per page, and vary them. Never put
  the same uniform fade-up on every section; that sameness is a generic AI
  tell. No parallax, no marquee on product pages, no stacked animation
  libraries (Framer Motion is the only one, and new sections should prefer
  plain CSS transitions).
- `@media (prefers-reduced-motion: reduce)` in `app/globals.css` disables
  smooth scrolling and collapses animations and transitions site-wide,
  including the graph flow. New keyframe animations must stay inside that
  rule's reach (global selectors already cover `*`).

## Accessibility (WCAG 2.2 AA basics)

- Visible focus everywhere: global `:focus-visible` outline uses `--ring`
  at 2px with 2px offset; never remove an outline without a replacement.
- Interactive targets at least 40px tall on marketing pages (buttons use the
  `lg` size, nav links have 10px vertical padding minimum).
- Text contrast: body text `--foreground` on `--background`; secondary text
  `--muted-foreground` (40% lightness) is the lightest grey allowed for text.
- Semantic order: one `h1` per page, sections labelled with `aria-label` or
  `aria-labelledby`, SVG visuals either `aria-hidden` (decorative) or
  `role="img"` with a text alternative.
- Layout is checked at 390px wide: no horizontal scroll, CTAs stack full
  width, the capability graph scrolls within its own figure if needed.

## Page structure (marketing)

Homepage order is fixed: hero (XFactory), problem, XFactory, Viveka,
verification, pilot, FAQ, final CTA. Services live on `/services`, funders
and partners on `/funders`. Neither may lead the homepage.
