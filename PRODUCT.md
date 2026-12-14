# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences with **equal weight**; each page targets its own, and no single group wins by default when needs conflict:

- **Real estate professionals:** agents, teams and brokerages (e.g. Avanti Way) who need social media, listing photography, headshots and AI tools to win listings and build their name.
- **Small business owners:** local businesses that want social media and AI automation done for them rather than learning it themselves.
- **Personal brands:** founders, creators and professionals growing their own reputation.

Visitors are usually evaluating whether to book a demo, buy a package or order a shoot.

## Product Purpose

Marketingverse is a Florida-based marketing agency. Its website (home.the-marketingverse.com; the apex and www domains redirect there) explains the services, shows proof of work, and turns visitors into demo bookings, package purchases and photography or headshot orders. Success means qualified visitors take one of those actions.

## Positioning

What a neighboring agency can't truthfully copy is the combination of the following:

- **In-person content shoots** included in plans, not stock imagery or templates
- **AI automation built in:** custom workflows, chatbots and CRM connections alongside the marketing
- **One all-in-one membership** covering social, branding, photography and tools instead of separate vendors
- **Real estate specialization:** listing photography, headshots and brokerage co-branding

## Operating Context

- Main site at `/`, plus audience landing pages: `/realtors`, `/avanti-way` (brokerage co-branded), and per-client proposal or story pages (`/prime-group*`, `/saaga*`, `/miami-display-proposal`) shared directly with prospects.
- Purchases and orders route to external tools: GoHighLevel (CRM and forms), `shop.mylisting.pro/Marketingverse` for listing photography, and payment popups.
- Videos are hosted on Vimeo, and photo galleries load from Google Drive thumbnails.
- Deployed on Vercel from `main` (Vite + React + TypeScript + Tailwind).

## Capabilities and Constraints

- Services: social media management plans, AI automation integrations, AI à-la-carte engines, listing photography packages, and headshot sessions. **Prices live in the site copy and change. Never invent or alter a price; confirm with the owner.**
- AI features (VerseBot chat, workflow simulator, voice bot) are currently **offline for security** behind `MAINTENANCE_MODE`. Keep the offline states presentable. Voice stays off until it uses server-issued tokens. See CONTEXT.md, "Security rules".
- Conventions: a single CTA below package cards (no per-card order buttons), and `RevealOnScroll` on major sections.
- **Bilingual:** the site must serve English and Spanish speakers (Miami market). Don't design layouts that break with longer Spanish text, and keep ES support in mind for every page.
- Legal: terms are governed by Florida law.

## Brand Commitments

- Name: **Marketingverse**. The AI assistant's name is **VerseBot**.
- Logos: `public/logo.png`. Client logos: `public/avanti-logo.png`, `public/prime-group-logo.webp`, `public/saaga-logo.png`.
- Before designing anything for a client (e.g. Avanti Way), check that client's brand guide in Google Drive and their website (avantiway.com) for visual identity, typography and style.

## Evidence on Hand

- Cinematic property tour videos on Vimeo (IDs in CONTEXT.md)
- Listing and headshot photo galleries on Google Drive (IDs in CONTEXT.md)
- Team photos in `public/team/`
- Client logos and proposal pages for Avanti Way, Prime Group, Saaga and Miami Display
- "Client Wins" and "What Our Clients Say" sections exist in `App.tsx`. Use only the testimonials and results already there, and never fabricate new ones.

## Product Principles

1. **Proof over promises:** real shoots, real tours and real client work lead, ahead of claims.
2. **One partner, one plan:** make the all-in-one membership obvious and easy to choose.
3. **Speak to each audience on its own page:** agents, businesses and personal brands each get copy and examples that fit them.
4. **Bilingual by default:** nothing should block a Spanish-speaking visitor.
5. **Safe AI:** AI features never expose keys or run unprotected, even if that means showing an offline state.
