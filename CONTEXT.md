# Marketingverse-Home — Project Context

> Last updated: 2026-12-01
> Purpose: Handoff document so a new Claude session (or a different Claude account) can continue development on the interactive sales-proposal system without losing context.

---

## Project Overview

**What it is:** Marketingverse's main marketing site (`Marketingverse-Home`), which also hosts a reusable **interactive, scrollytelling-style sales proposal deck system** built for client pitches.
**Live domain:** `home.the-marketingverse.com` (production = `main` branch on Vercel; other branches get preview deployments)
**GitHub repo:** `rkorda1234/Marketingverse-Home`
**Git branch for development:** `claude/saaga-proposal-app-plan-9wsh7s` (push here; merge to `main` only once the user approves — merging to `main` triggers the real production deploy)
**Stack:** React 18 + TypeScript + Vite 5 + Tailwind 3, multi-page Vite app (each client-facing page is its own `.html` + `.tsx` entry wired into `vite.config.ts` and `vercel.json`)

---

## The Proposal Deck System (main recent work)

The core deliverable of this thread of work: a **reusable, content-agnostic proposal deck** so future client pitches are mostly new content files, not new UI builds. First (and so far only) real instance: **Saaga Family Wealth**, a Miami-based family wealth management firm.

### Architecture

- **`data/proposals/types.ts`** — discriminated-union `Scene` type (`hero`, `richText`, `pipelineTable`, `phase`, `cardGrid`, `timeline`, `investment`, `checklist`, `about`, `cta`). Each scene type has its own `Beat` union — the content is chunked into "beats" that reveal progressively as the viewer clicks/taps forward.
- **`components/proposal/ProposalDeck.tsx`** — the shell. Manages `{sceneIndex, beatIndex, direction, phase}` state machine, keyboard/touch/arrow navigation, progress dots, nav-arrow intro animation + particle trail, persistent corner logo badge. Renders scenes via a switch that delegates to scene-specific renderers.
- **`components/proposal/SceneScrollArea.tsx`** — scroll handling shared by all scenes (caps content height, auto-scrolls new beats into view, shows a non-overlapping "more below" chevron cue).
- **`components/proposal/BeatIn.tsx`** — mount-triggered fade/rise/blur reveal wrapper for each beat.
- **`components/proposal/CountUp.tsx`** — animated number count-up (cubic ease-out) for investment figures.
- **Per-client files**: a new client proposal = one new data file (`data/proposals/<client>.ts` exporting a `Proposal` object) + a thin entry pair (`<client>.html` + `<client>.tsx` mounting `<ProposalDeck proposal={...} />`) + one line each in `vite.config.ts`'s `rollupOptions.input` and `vercel.json`'s `rewrites`. No component code needs to change — this was validated when the Saaga proposal was restructured from 17 scenes to 14 scenes with zero component changes.

### Standalone style guide

**`docs/proposal-deck-style-guide.md`** — a client-content-free guide to the exact visual system (fonts, color palette, core CSS primitives, the step-through deck structure, the beats reveal model, exact motion/easing values, and all 9 reusable scene types), written so it can be handed to a different session/account to build a similarly-styled deck for a different client **in a different codebase**. If continuing work in *this* repo, reuse the existing `components/proposal/` system directly instead (new data file + entry point) rather than rebuilding from the guide.

### Live Saaga instances

- **`/saaga`** → `data/proposals/saaga.ts` — the current, real, phased **"Stage 1"** proposal: branding refresh (lighter than a full rebrand), discovery, website (no AI concierge), interactive sales presentation (no AI features) with 4 static illustrative tools, plus a hard-copy PDF **and** a separate FAQ-style leave-behind summary. Final price: **$18,000** one-time. Ends with an unpriced "What's Possible Next" teaser (AI-Powered Personalization, Content & Visibility Engine, Additional Add-Ons) so Saaga's CEO (Juan Pablo) can present a simple phase-1 ask to his board, with future AI-powered phases teased but not priced.
- **`/saaga-phase-2`** → `data/proposals/saaga-phase-2.ts` — the **original full-vision proposal** (17 scenes, "Financial Hospitality" concept, $42,000 one-time + $4,000/mo), preserved at this separate URL after `/saaga` was repurposed for the new Stage 1 pitch.
- Client logo: `public/saaga-logo.png` — processed from a client-uploaded file whose "transparent" background was actually a baked-in checkerboard pattern in the RGB channels (alpha was 255 everywhere); fixed via a Python/PIL script detecting low-RGB-spread + high-brightness pixels and rebuilding real alpha.

### Known fixes/gotchas worth knowing before touching this code

- Scroll-cue ("more below" indicator) must live in normal document flow, never as an absolutely-positioned overlay on top of content — a prior version obscured text and was explicitly flagged by the client-facing user.
- Scrollable scene containers need bottom padding (`pb-10`) or `.mv-glass`'s box-shadow bleed gets clipped.
- Tailwind's `img { display: block }` preflight means `text-center` alone won't center an `<img>` — add `mx-auto` explicitly.
- Scene transitions use a 3-phase state machine (`leaving` → `entering` → `idle`) with a double `requestAnimationFrame` to avoid React/browser batching from swallowing the enter animation.
- Vercel Authentication (SSO) on preview deployments was disabled project-wide during this build so client preview links aren't gated — this affects **all** preview deployments project-wide, not just Saaga's.

---

## Routing (`vercel.json`)

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/thank-you", "destination": "/thank-you.html" },
    { "source": "/avanti-way", "destination": "/avanti-way.html" },
    { "source": "/saaga", "destination": "/saaga.html" },
    { "source": "/saaga-phase-2", "destination": "/saaga-phase-2.html" },
    { "source": "/((?!thank-you|avanti-way|saaga-phase-2|saaga).*)", "destination": "/index.html" }
  ]
}
```

Adding a new client page = add its rewrite here **and** add it to `rollupOptions.input` in `vite.config.ts`, following the `saaga` pattern exactly.

---

## Deployment / Verification Notes

- `main` branch = production (`home.the-marketingverse.com`); other branches = Vercel preview deployments.
- This sandbox has no direct internet egress (`curl` to external domains fails with `EGRESS_BLOCKED`), so deployment verification goes through the Vercel MCP tools instead (`list_deployments`, `get_deployment`, `web_fetch_vercel_url`) rather than `curl`.
- Always run `tsc --noEmit` and `npm run build` before pushing.
- Merge-to-main workflow used in this build: `git fetch origin main && git checkout -B main origin/main && git merge --ff-only <feature-branch> && git push origin main`, done only after the user explicitly approves going live.

---

## Other Recent Work in This Repo (not part of the proposal system, done by other sessions)

- `/avanti-way` — Avanti Way landing page, recently got a "Client Wins" section (4-column layout).
- A realtors landing page (clean, social-only, calendar-focused), ad attribution tracking, AI integrations updates, logo CDN fallback.
These are unrelated to the proposal deck work above but live in the same repo/branch history — mentioned here so a new session isn't confused by unfamiliar recent commits.

---

## Potential Next Steps

- Build additional client proposal decks using the style guide + existing component system (new data file + entry point per client).
- If a new client proposal is requested for a different brand, decide whether to build it inside this repo (reusing `components/proposal/`) or port the system into a different codebase using `docs/proposal-deck-style-guide.md`.
- No open bugs or pending user feedback as of this commit — the last explicit user requests (lower Stage 1 price to $18,000, move it to `/saaga`, preserve the original at `/saaga-phase-2`, and produce the standalone style guide) have all been completed and deployed/committed.
