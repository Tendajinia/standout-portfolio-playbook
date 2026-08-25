# Accessibility & Performance Review — Current State

Re-audited the live page after last round's fixes: WCAG contrast math on every visible text node in both themes (187 nodes each), keyboard/focus checks, and an asset inventory. Nothing changed in this pass.

## Accessibility

### Color contrast — passing
- Light mode: 0 failures across 187 text nodes.
- Dark mode: 0 failures across 187 text nodes.
- The previously failing spots are now clean: the blue accent on the dark testimonials band uses a brighter blue, dark-mode button labels are dark-on-blue, muted body text was darkened for the tinted Projects/Skills backgrounds.

### Keyboard navigation — passing
- Skip-to-content link is first in the tab order.
- Mobile menu closes on Escape and returns focus to the hamburger; it is removed from the tab order when closed.
- Anchor links move real focus to the target section, not just the viewport.

### Visible focus states — passing
- A shared `focus-visible` ring using the `--ring` token now applies to links, buttons, and `[tabindex]` elements, so custom nav/hero/contact elements no longer rely on the low-contrast browser default. shadcn form controls keep their own rings.

### Remaining minor items
- `src/routes/auth.tsx` still uses `min-h-screen` instead of `min-h-dvh` (the public portfolio page and root shell were converted; this admin sign-in page was missed). Cosmetic clipping risk on mobile browsers with dynamic toolbars.
- `prefers-reduced-motion` is honoured globally, so the hero reveal is safe.

## Performance

- Still zero `<img>` elements on the page — the design is type plus Lucide icons. So there are no oversized images, no compression wins, and lazy-loading below the fold is a non-issue today. It becomes relevant the moment a headshot or project screenshots land.
- No `og:image` / `twitter:image` asset exists, so link previews fall back to a generated screenshot.
- Fonts: Bricolage Grotesque (3 weights, variable opsz) and Inter Tight (3 weights) from Google Fonts with `preconnect` and `display=swap` — correct setup, and the largest render-blocking cost on the page. Trimming to the weights actually used would shave the critical path.
- Icons are per-component imports from `lucide-react`, so they tree-shake. All content is server-rendered in one document with no client fetch blocking first paint.

## Suggested priority if you want changes

1. Add a share image (headshot or brand card) and wire `og:image` / `twitter:image` — the only visible gap for recruiters sharing the link.
2. Trim unused font weights.
3. Swap `min-h-screen` for `min-h-dvh` on the admin sign-in page.

Tell me which of these to implement.
