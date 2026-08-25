# Portfolio Colour Refresh: Deep Indigo & Amber

## Goal
Apply the selected **Deep Indigo & Amber** palette to the existing single-page portfolio so it feels sophisticated, global, and confident while keeping all current content, layout, and the hero section intact.

## Selected Palette
- **Navy ground** `#0F172A` — primary dark surface
- **Off-white** `#F8FAFC` — primary light text and light backgrounds
- **Amber** `#F59E0B` — primary accent / CTA
- **Sky blue** `#38BDF8` — secondary accent / links / highlights
- **Slate navy** `#1E293B` — cards, secondary surfaces, borders

## Scope
- No content changes.
- No layout or component structure changes.
- Hero section stays visually as-is apart from colour tokens.
- Resume download, contact form, and navigation behaviour remain unchanged.

## Plan

### 1. Update design tokens in `src/styles.css`
- Replace warm brand variables (`--ink`, `--cream`, `--clay`, `--olive`, `--sand`) with the indigo/amber set.
- Map semantic tokens:
  - `--background`: light `#F8FAFC` in light mode, dark `#0F172A` in dark mode.
  - `--foreground`: dark `#0F172A` in light mode, light `#F8FAFC` in dark mode.
  - `--primary`: navy `#0F172A` (light mode) / amber `#F59E0B` (dark mode).
  - `--accent`: amber `#F59E0B`.
  - `--accent-foreground`: navy `#0F172A`.
  - `--secondary`: slate `#1E293B` (light mode) / sky `#38BDF8` (dark mode).
  - `--muted`, `--border`, `--ring`, `--card` adjusted for the new palette.
- Keep `oklch` format for all colour values.
- Preserve `Bricolage Grotesque` display font and `Inter Tight` body font.

### 2. Audit and update component colour usage
Review each portfolio component and replace hardcoded or warm-theme classes with semantic tokens:
- `Hero.tsx` — headline accent, CTA backgrounds, stat grid borders.
- `About.tsx` — eyebrow, headings, focus-area grid.
- `Projects.tsx` — project cards, tags, links.
- `Testimonials.tsx` — dark section background becomes navy, quote accents become amber/sky.
- `Skills.tsx` — skill tags, certification cards.
- `Contact.tsx` — form inputs, submit button, contact links.
- `SiteNav.tsx` — nav background on scroll, resume button.

### 3. Verify contrast and accessibility
- Confirm amber on navy and navy on off-white meet WCAG AA contrast.
- Check focus states (`--ring`) remain visible.

### 4. Build and preview validation
- Run the dev build.
- Open the preview to confirm the new palette renders consistently across all sections.
- Capture a screenshot for the user.

## Deliverables
1. Updated `src/styles.css` with the Deep Indigo & Amber token system.
2. Component class-name updates to use the new tokens.
3. Successful build and verified preview.
