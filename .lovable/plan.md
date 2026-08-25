# Site walkthrough — audit report (no fixes applied)

## 1. Broken / incorrect links

| Where | Issue |
|---|---|
| 404 page section shortcuts | Links to `#projects` and there is no such anchor — the Projects section id is `work`. Same for the label list: nav uses "Work", 404 uses "Projects". Clicking it lands at the top of the page. |
| `og:url` and `<link rel="canonical">` on the homepage | Both are set to the relative value `/`. Canonical and og:url must be absolute URLs; crawlers and social scrapers ignore relative values. Same for `url` in the Person JSON-LD. |
| `twitter:site` in the root head | Still `@Lovable` — a template leftover. Should be `@onchainlayla` or removed. |
| Root head `og:type: website` vs homepage `og:type: profile` | Two conflicting values emitted for the same page. |
| Projects | No outbound links at all — no case study, repo, report, podcast, or LinkedIn post per project. Recruiters have nothing to click. |
| Social profiles | X profile appears only in JSON-LD, never as a visible link. Contact lists email, phone, LinkedIn — no X, no WorkWise/podcast link. |
| `robots.txt` | No `Sitemap:` line, and there is no `sitemap.xml`. |

## 2. Placeholder / leftover text

- `twitter:site: "@Lovable"` (above) — the only true template placeholder left in metadata.
- No `og:image` / `twitter:image` anywhere, so link previews render as a bare text card. This is still the open item from the earlier SEO pass.
- Form field placeholders "Jane Doe" / "jane@company.com" are intentional examples, not leftovers — flagging only so you can confirm you want them.
- Favicon is the default `public/favicon.ico`, not a personal mark.

## 3. Spacing & typography inconsistencies

- **Hero vertical rhythm** breaks the pattern: every other section uses `py-20 sm:py-28`, the hero uses `pt-16 sm:pt-24` with a fixed `pb-20` that never scales up on desktop. The gap under the stat row reads tighter than the gaps between later sections.
- **Eyebrow label** is the `eyebrow` utility in About / Work / Skills / Contact / 404, but Testimonials hand-rolls the same styling with different tracking (`tracking-[0.18em]` vs the utility's value) so the label is subtly off from its siblings.
- **Section dividers** are inconsistent: Hero, About, Work, Testimonials, Skills all end with `border-b`; Contact has none, so the footer's `border-t` is the only separation — fine visually, worth confirming it's deliberate.
- **Card padding** is `p-7` on About focus areas, project cards, testimonials, and the contact form — consistent. But project cards use `mt-14` for the grid while About uses `mt-16` for its grid, and Skills uses `mt-14`. One value would be tidier.
- **Testimonial card headings** use an uppercase micro-label as the `h3`, whereas project cards use a large display `h3`. Structurally valid, visually two different "card title" languages.
- **Nav link colour** is `text-muted-foreground` with no active-section indication — nothing tells the visitor which section they're currently in.
- Minor: a stray double blank line inside `About.tsx` between the heading column and the paragraph column (cosmetic, no render effect).
- Hero has three pill buttons in one row ("See my work", "Start a conversation", "Download resume"), and the nav also shows a Resume button — the resume CTA appears three times on the page (nav, hero, contact) with three different labels: "Resume", "Download resume (PDF)", "Download my resume (PDF)".

## 4. Content gaps

**Highest value for recruiters and clients**

1. **No proof links or artefacts.** Six strong projects, zero links, images, screenshots, or numbers-in-context. A dashboard project with no dashboard visual is the biggest missed opportunity on the page.
2. **No client testimonials.** All three quotes are supervisors (CHAI, UN RCO x2). The section heading even says "What supervisors say" — for the client audience there's nothing from a client engagement.
3. **No services / "work with me" framing.** The site reads as a CV for hiring managers; a prospective client sees no statement of what can be bought (advisory, dashboards, research, strategy sprints) or how engagements typically run.
4. **Stat wording is ambiguous.** "30% — Web traffic lift at UNRCO" flattens the underlying "grew traffic from social campaigns from 5% to 30%" (that's a share of traffic, not a 30% lift). "4 — Countries worked in" and "35+ — Professional certifications" have no supporting detail anywhere on the page.

**Secondary**

5. No experience/timeline view — roles are only visible as project orgs, so the career arc (Buckingham → UN/IOM → CHAI → founder → MIT) isn't skimmable.
6. No availability or engagement signal (open to roles? consulting? timezone/notice period?) beyond "working globally".
7. Contact form has no expected-reply-time text before submission (it only appears after success) and no consent/privacy line even though submissions are stored.
8. Skills lists tools but not seniority or years — a recruiter can't tell "used once in a course" from "shipped in production".
9. No writing/speaking section, despite a podcast, panel appearance, and policy-facing writing all being mentioned in copy.
10. Footer is minimal: no nav, no social links, no email — dead end for anyone who scrolls past Contact.

## 5. Verified as fine

- All five nav anchors (`#about`, `#work`, `#testimonials`, `#skills`, `#contact`) resolve to real section ids; `#top` resolves to the hero.
- Heading hierarchy: one `h1` (hero), `h2` per section, `h3` in cards — no skipped levels; the 404 page has its own single `h1`.
- Auth and admin routes both have their own titles/descriptions, and admin is `noindex`.
- Resume download link resolves through the asset pointer and is consistent across nav, hero, and contact.
- No images on the page, so no missing alt text and nothing to lazy-load.

## Suggested priority if you want fixes

1. 404 `#projects` anchor, absolute canonical/og:url, `twitter:site`, duplicate `og:type` (quick correctness wins)
2. `og:image` share card + personal favicon
3. Project proof links / visuals
4. One client testimonial + retitle the section
5. Stat wording precision, footer links, services framing
6. Spacing/typography normalisation (hero padding, eyebrow utility, grid margins, single resume CTA label)
