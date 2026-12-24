# Design system

**Personality**: trusted, human, modern, community-centred, privacy-focused. No stock people imagery; illustrations use abstract product UI.

## Tokens (`src/app/globals.css`)

- Brand teal `brand-50…950` (primary actions `brand-700`, 7:1 on white).
- Clay accent `clay-50…700` (text use `clay-600`+ only; `clay-500` is decorative).
- Neutrals: `ink` (text), `muted` (secondary text, ≥4.5:1 on canvas), `line` (borders), `canvas` (page), `surface`.
- Type: Atkinson Hyperlegible Next (body and UI, chosen for low-vision legibility), Bricolage Grotesque (`font-display`: page titles and headings).
- Radius `--radius-card` 1.25rem; shadows `--shadow-card`, `--shadow-lift`; motion rules below.

## Components (`src/components/ui`)

`Button`/`ButtonLink` (primary, secondary, ghost, danger, accent, inverse; sm/md/lg ≥ 36px), `Card`/`CardHeader`/`CardBody`/`PageHeader`, `Badge`, **`VerificationBadge`** (only renderer of verification state), `DemoBadge`, `Alert`, `EmptyState`, `NotConfigured`, form controls (`Field`, `TextField`, `TextAreaField`, `SelectField`, `Checkbox` 24px, `Fieldset`), `ActionForm` + `SubmitButton` (pending state, announced errors, input preserved), `SafeMarkdown`, `KoraLogo`/`KoraMark`.

## Accessibility baseline

WCAG 2.2 AA verified by axe on every page at desktop and mobile: skip link, `main#main`, single h1, labelled controls, `aria-live` status, visible focus ring, 24px targets, no horizontal scroll at 390px.

## Motion

- `Reveal` (`components/marketing/reveal.tsx`): `up`, `left`, `right`, `scale`, `stagger` (children in turn), `words` (headings using `Words`). Marketing pages only. Content is visible without JavaScript.
- `pin:` variant: applies only on wide, tall-enough windows when motion is welcome. Base styles must be a complete, unpinned layout.
- Page transitions: `template.tsx` uses `PageTransition`. Shared elements use `<ViewTransition name share="morph" default="none">`; names must be unique on a page.
- `loading.tsx` skeletons (`ui/skeleton.tsx`) cover lists and app areas. Do not add one above `/providers/[slug]`: it would turn 404s into 200s and stop the card morph. `LinkPending` gives feedback there instead.
- Success feedback (`Alert drawCheck`, `SaveButton`) plays only after the server confirms.
- Everything is disabled by `prefers-reduced-motion`.
