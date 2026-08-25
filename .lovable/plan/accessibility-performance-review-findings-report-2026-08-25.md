# Accessibility & Performance Review — Findings Report

Audited the live page at 375/768/1440 with computed styles, WCAG contrast math on the actual palette tokens, keyboard/focus checks, and an asset inventory. Nothing has been changed.

## Accessibility

### Color contrast (measured, WCAG 2.1)

The blue accent (`--clay`, #2563EB) is the weak point. Ratios against the surfaces it actually sits on:

| Combination | Ratio | Needs | Verdict |
|---|---|---|---|
| Body text on background (light) | 16.96 | 4.5 | pass |
| Body text on background (dark) | 16.96 | 4.5 | pass |
| `muted-foreground` on background (light) | 4.55 | 4.5 | pass, barely |
| `muted-foreground` on background (dark) | 6.76 | 4.5 | pass |
| Blue accent on light background | 4.94 | 4.5 | pass |
| Blue accent on dark navy (dark mode + testimonials band) | 3.43 | 4.5 | **fail** |
| Blue accent on testimonial card surface | 2.83 | 4.5 | **fail** |
| Secondary blue (`--olive`) on light background | 3.52 | 4.5 | **fail** |
| White text on blue button | 4.94 | 4.5 | pass |

Affected places:
- Testimonials section (`Testimonials.tsx`): the uppercase impact labels are blue on a permanently dark navy band — 2.8-3.4, the worst offenders on the page.
- Every `eyebrow` label (About, Work, Skills, Contact, hero role line) in dark mode — 12px blue on navy at 3.43.
- Project organisation lines in `Projects.tsx` use the lighter blue at 14px on light background — 3.52.
- Blue accent icons in `Contact.tsx` and the project index numbers share the same problem in dark mode.

### Keyboard navigation
- Focus is reachable everywhere and the mobile menu is correctly removed from the tab order when closed (`hidden`), so no hidden focus traps.
- **No skip-to-content link** — keyboard users tab through the whole nav on every visit.
- **Mobile menu doesn't close on Escape** and focus isn't returned to the hamburger button; it also stays open if the user tabs past it.
- Smooth-scroll anchors move the viewport but never move focus to the target section, so screen-reader and keyboard users stay at the top of the document after activating a nav link.

### Visible focus states
- Custom anchors and buttons (nav links, hero CTAs, resume pills, contact links) rely on the browser default outline. It exists, but on the dark navy band and on the filled blue buttons the default ring is low-contrast and easy to lose.
- The shadcn form controls (name, email, message, submit) do have proper `focus-visible` rings — they are fine.
- There is a `--ring` token defined in the palette that the custom elements never use.

### Other a11y notes
- The hero reveal animation has **no `prefers-reduced-motion` guard**.
- Layout containers use `min-h-screen` rather than `min-h-dvh`, which can clip on mobile browsers with dynamic toolbars.
- Positive: one H1, clean H2/H3 nesting, `aria-labelledby` on every section, `aria-label` on both icon-only buttons, `lang="en"` set, all decorative icons `aria-hidden`, tap targets now 44px+.

## Performance

- **No `<img>` elements at all** on the page — the design is type and Lucide icons only. So there is nothing to compress, no oversized images, and lazy-loading below the fold is a non-issue today. It becomes relevant the moment a headshot or project screenshots are added.
- No `og:image` / `twitter:image` asset exists yet either — link previews currently fall back to a generated screenshot.
- Fonts are loaded from Google Fonts with `preconnect` and `display=swap` — correct setup. Two families with several weights each is the largest render-blocking cost on the page; trimming unused weights would shave the critical path.
- Icons are imported per-component from `lucide-react`, so they tree-shake; no icon-font bloat.
- Section content is server-rendered in one document, no client-side data fetch blocks first paint.

## Suggested priority if you want fixes

1. Blue-on-dark contrast in the testimonials band and dark-mode eyebrows, plus the lighter blue on project org lines (the only real WCAG failures).
2. Focus rings using the existing `--ring` token on custom links and buttons.
3. Skip-to-content link, Escape-to-close and focus return for the mobile menu, focus move on anchor navigation.
4. `prefers-reduced-motion` guard and `min-h-dvh`.
5. Font weight trim, and add a share image when a photo is available.

Tell me which of these you want and I will implement them.
