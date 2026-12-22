# Project memory

## Product intent & audience

- **Cholo Geajai** — a community/social web app for a group (dedicated to 50th-CCR, 2024 Batch-CC); core flows: account creation, verification, finding friends, sharing and chatting.
- Priority: simple, easy-to-use UI; homepage surfaces only clean, important info plus a user guide and contact details.

## Brand personality & voice

- Friendly, welcoming, community-oriented; light and approachable tone.

## Visual design & UX direction

- Theme evolved from "liquid crystal" (white-to-blue gradients) to an **off-white / mostly-white** look per user request: plain white background, white glass cards with light gray borders and subtle shadows, much fainter floating accents.
- Blue retained only as an accent color (buttons, icons, links) to keep the design feeling fresh but clean and bright.
- Homepage structure: simple hero with one primary CTA ("Join the community"), "How it works" 4-step user guide (create account → get verified → find friends → share & chat), contact cards, clean footer with dedication text.
- Contact info displayed as tappable cards: Instagram `_.Mukhosh._` and email `geajao.official@gmail.com` (possible typo in source "gmaill.com" — see open questions).
- Keep components consistent with existing Footer and Logo; use `@/` alias and lucide-react icons.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react only (per `.bolt/prompt` global instructions — no extra UI/icon packages).
- Simplicity favored over visual heaviness; a file rewrite was needed once due to corrupted write — verify builds after large page writes.
- User actively steers visual palette; off-white direction confirmed as current preference (earlier blue-heavier version replaced).

## Open questions & assumptions

- Email in contact info may contain a typo (`gmaill.com` vs `gmail.com`) — confirm with user.
- Exact white/blue balance not yet validated by user — may need to go even whiter or add more blue.
- Homepage CTA target flow (signup/verification path) not yet verified by user in live preview.