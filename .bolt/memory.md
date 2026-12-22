# Project memory

## Product intent & audience

- **Cholo Geajai** — a community/social web app for a group (dedicated to 50th-CCR, 2024 Batch-CC); core flows: account creation, verification, finding friends, sharing and chatting.
- Priority: simple, easy-to-use UI; homepage surfaces only clean, important info plus a user guide and contact details.

## Brand personality & voice

- Friendly, welcoming, community-oriented; light and approachable tone.

## Visual design & UX direction

- Theme: "liquid crystal" — light white-to-blue gradient backgrounds, frosted-glass cards, gentle floating animations.
- Previous dark 3D-crystal homepage was intentionally replaced with the light, minimal design.
- Homepage structure: simple hero with one primary CTA ("Join the community"), "How it works" 4-step user guide (create account → get verified → find friends → share & chat), contact cards, clean footer with dedication text.
- Contact info displayed as tappable cards: Instagram `_.Mukhosh._` and email `geajao.official@gmail.com` (email typo in source "gmaill.com" may need correction).
- Keep components consistent with existing Footer and Logo; use `@/` alias and lucide-react icons.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react only (per `.bolt/prompt` global instructions — no extra UI/icon packages).
- Simplicity favored over visual heaviness; a file rewrite was needed once due to corrupted write — verify builds after large page writes.

## Open questions & assumptions

- Email in contact info may contain a typo (`gmaill.com` vs `gmail.com`) — confirm with user.
- Homepage CTA target flow (signup/verification path) not yet verified by user in live preview.