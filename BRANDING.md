# SEAMUNs branding

This dashboard uses a **United Nations–inspired design system** so it feels institutional, clear, and globally recognizable while staying part of **SEAMUNs** (South East Asia Model United Nations).

**Capitalization:** Use **SEAMUNs** for the brand and app name (“SEAMUNs Dashboard”). Use **seamuns.site** (all lowercase) when referring to the domain or URL.

## United Nations palette

- **UN Blue (brand / accent):** `#009EDB` — primary actions, links, active states, header accent
- **UN Navy:** `#002F6C` — headings and primary text in light mode
- **UN Sky (light):** `#E6F4F9`, `#F0F8FC` — background tints
- **White:** `#FFFFFF` — cards and elevated surfaces in light mode
- **Dark mode:** Base `#0A1628`, cards `#1A3050`, accent `#4DB8E8`
- **Success / danger:** green and red for status (semantic only)

Defined in `next/app/globals.css` as CSS variables (`--brand`, `--brand-soft`, `--accent`, `--text`, `--bg-base`, etc.). The default color theme “Gold & Blue” is set to UN blue.

## Typography

- **Body:** Source Sans 3 — readable, professional, used by many institutions
- **Display / headings:** Plus Jakarta Sans — clear, modern, distinctive

## Links to seamuns.site

- Header: “seamuns.site” link next to the logo
- Home: “Part of SEAMUNs” in the tagline
- Footer: “Part of SEAMUNs — Model UN conferences across South East Asia”

Keeping these and the palette in sync with seamuns.site maintains consistent branding across the main site and this dashboard.

## Light / dark and color themes

- **Default:** Light mode (seamuns.site-style) — light gray background (`#f1f5f9`), white cards, dark text.
- **Theme selector:** Appearance (Light / Dark) + Color theme (Default, Health, War, Women, Nature, Peace, Economy, Education, Human rights). Both persisted in localStorage.

## UI patterns (seamuns-style)

- **Header:** Taller bar (h-16), nav in a pill strip (rounded container with pill-style active tab).
- **Cards:** `.card-block` — `--radius-card` (1rem), border, `--bg-card`, light shadow.
- **Buttons / nav:** Rounded rectangles (`rounded-lg`, `--radius-btn`) for nav items and sidebar section buttons; active = filled brand/gold.
- **Section headings:** `.section-heading` (serif, 1.5rem) + optional `.section-subtitle` (muted, 0.875rem).
- **Page bars:** Chair/Delegate page title bars use a thin bottom shadow for separation.
