# Context — Marketingverse-Home / Prime Group Engagement

Written for a fresh Claude session (possibly on a different account) picking up this work. Read this before doing anything else in this repo.

## What this repo is

`Marketingverse-Home` is Ricardo Korda's (the user) marketing agency's own site/proposal repo. It hosts the agency's main site plus a set of single-page client proposal decks and tools, each rewritten to a clean URL via `vercel.json`:

- `/` — main agency site (`App.tsx`, built with Vite)
- `/avanti-way`, `/saaga`, `/saaga-phase-2`, `/realtors` — other client proposals
- `/prime-group` — Prime Group proposal/site-visit page (`prime-group.html`)
- `/prime-group-proposal` — an earlier proposal variant (`prime-group-proposal.html`)
- `/prime-group-story` — the main Prime Group pitch deck, a horizontal slide-deck format (`prime-group-story.html`)
- `/prime-group/prepform` — Prime Group pre-meeting onboarding form (`prime-group-prepform.html`), built by a separate Claude Code session from `docs/prime-group/discovery-brief.md`

**Deployment:** Vercel project `marketingverse-home` (team `ricardo-korda-s-projects`). Production domain is `the-marketingverse.com` / `home.the-marketingverse.com`, but **production deploys from `main`**, not from this branch. This branch (`claude/let-ib70iu`) only has a preview deployment. If `/prime-group/prepform` needs to go live on the real domain, the branch needs to be merged into `main` first — check with the user before merging, since that's a user-facing production push.

## What this specific engagement is

Marketingverse is the marketing agency for **Prime Group Ltd.**, a Cayman Islands hospitality group run by Dylan Benoit (founder/chef, public face of the group) and Alberto Beraha (GM, co-founder, and the user's cousin's son). Prime Group operates 7 venues on Grand Cayman:

- **Uncle Liu's** — upscale Chinese/pan-Asian dinner restaurant, Seven Mile Beach
- **Coconut Room** — Filipino kitchen, Seven Mile Beach
- **Lucky Rabbit** — Japanese izakaya, known locally for karaoke
- **Carnivore Smash Burger** — smash burgers, Seven Mile Beach
- **San Si Wu** — Chinese noodles/street food, delivery-focused
- **Yallah** — Mediterranean fast-casual, Camana Bay
- **Prime Kitchen** — private chef/catering arm, not a walk-in restaurant

Two more venues are being discussed for a 2027 opening (no details yet).

### Commercial status: Agreement executed

After a long negotiation (chat-drafted emails/WhatsApp to Alberto), a **Marketing Services Agreement was signed by both parties on Nov 24, 2026** (Alberto Beraha for Prime Group, Ricardo Korda for Marketingverse). Key terms:

- 3% of Prime Group's monthly Net Sales, **CI$10,000/month floor**
- Transition month at CI$4,500, transition starts Jan 2027, service term starts **Feb 1, 2027**, initial 9-month term, 90-day notice to cancel after that, 30-day cure for breach
- Marketingverse covers paid search/social, display/video, offline media, event/promotion marketing, graphic design, influencers, website maintenance/SEO/CRM, and a **quarterly Cayman visit** (Marketingverse's own cost)
- **Spend cap**: Marketingverse keeps combined ad/event spend to a *running average* of CI$1,650/month (not a strict per-month ceiling — unused amounts carry forward). This running budget **increases permanently by CI$200/month for each new venue** that graduates off its own new-venue fee. Overages beyond the running budget require Prime Group's approval and are funded directly by Prime Group (not deducted from the fee).
- **New venues**: Prime Group pays CI$2,000 one-time + CI$400/month until that venue's own 3% of sales exceeds CI$400. While on that fee, Marketingverse funds up to CI$200/month in ad spend for that venue specifically (separate from, and smaller than, the main running budget — sized so the CI$400 fee always covers it with margin).
- **Junior hire**: fully discretionary/Marketingverse-funded if they choose to bring one on (not Prime Group-funded, unlike earlier drafts)
- Website fixes are explicitly **excluded** from this agreement — deferred to a future, separate budget conversation if Prime Group wants them done
- Annual true-up at Prime Group's Jan 31 financial year-end: one-directional, Prime Group pays any shortfall vs. 3% of annual sales, Marketingverse keeps any excess paid under the floor
- Cayman Islands governing law
- Net Sales defined in Annex A via Revel POS ("Sales Summary → Net Sales") for 6 venues + Xero ("Total Trading Income" under Prime Kitchen tracking category) for Prime Kitchen specifically

**The signed agreement itself is not stored in this repo** — it's a Word doc delivered directly to the user, not committed to git (contains signed legal content). If you need its exact text, ask the user for the current copy; do not reconstruct it from memory.

A separate, Prime-Group-specific **Liability Agreement addendum** was also drafted (adapted from the user's generic agency template) but has an unfilled `[Services Agreement date]` placeholder — not resolved as of this writing, and also not stored in this repo.

### Brand status: mostly undefined, a Discovery Brief is out

Prime Group has no formal group-level brand guide yet (tone, visual identity, positioning are all unconfirmed). A **Discovery Brief** (`docs/prime-group/discovery-brief.md`) was sent to the client to gather this — 20 questions across 8 sections, plus an asset/access checklist (social accounts, website/CMS, DNS access, etc). **Answers are still pending as of this writing.**

`docs/prime-group/brand-guide-basic.md` is a conservative placeholder brand reference — it deliberately does NOT invent tone/colors/positioning, and flags everything as "unconfirmed" pending the Discovery Brief. Update it once real answers come back; don't guess.

⚠️ Important: an earlier internal sales deck (`prime-group-story.html`) used placeholder visual styling for pitch purposes only. The client has explicitly confirmed this is **not** representative of Prime Group's actual brand. Never treat that deck's look as brand guidance.

### Website audit + customer-facing knowledge base (most recent work)

All 7 venues' live websites were scraped for menu/FAQ/hours/contact data to build a factual knowledge base for a customer-facing AI agent (the user mentioned GoHighLevel/GHL as the target platform). Two deliverables exist in `docs/prime-group/`:

- **`venues-database.json`** — structured version, one object per venue, with `data_quality` sections flagging gaps and discrepancies found on each site
- **`knowledge-base.txt`** — the same content in plain text, formatted for pasting directly into a GHL agent's knowledge base text box (already delivered to the user this way)

Known data-quality issues baked into these files (also written up for Alberto in `website-issues-note.md`, not yet sent as far as this session knows — confirm with the user):
- **Carnivore**: homepage says "no reservations required" vs. contact page asking groups of 8+ to reserve; two different emails (sheena@ vs reservations@primegroup.ky); inconsistent phone formatting
- **Prime Kitchen**: two different Cayman phone numbers across pages
- **Coconut Room**: "lechon" advertised in FAQ/catering copy but not actually on the menu; reservation buttons are dead links
- **Lucky Rabbit**: no address or email anywhere on the site; its well-known karaoke feature isn't documented on the site at all
- **San Si Wu**: menu items render via JavaScript — a plain HTTP fetch misses them; had to re-fetch with a headless browser (Playwright, pre-installed in this environment) to get the real menu

The **GHL knowledge-base setup itself was in progress and not finished** when this session's history was last confirmed — the user asked for the onboarding form link mid-task and the conversation moved to this handoff instead. Next concrete step: confirm with the user whether the GHL agent knowledge base has been pasted in yet, and whether they still want the website issues sent to Alberto.

## Repo layout cheat sheet

```
docs/prime-group/
  discovery-brief.md       — the 20-question client discovery form (sent, awaiting answers)
  brand-guide-basic.md     — placeholder brand reference, mostly "unconfirmed" by design
  venues-database.json     — structured venue data (menus, hours, FAQs, flagged discrepancies)
  knowledge-base.txt       — same data in plain text, GHL-paste-ready
  website-issues-note.md   — casual note to Alberto listing site bugs/inconsistencies to fix
prime-group.html            — /prime-group route
prime-group-proposal.html   — /prime-group-proposal route (earlier variant)
prime-group-story.html      — /prime-group-story route, the main pitch deck
prime-group-prepform.html   — /prime-group/prepform route, pre-meeting form
```

## Open items for the next session

1. GHL agent knowledge base — confirm status with the user, finish if not done.
2. Website issues note to Alberto — confirm whether it's been sent.
3. Discovery Brief answers — check if the client has responded; if so, update `brand-guide-basic.md` with real info instead of placeholders.
4. San Si Wu's "temporarily closed / relocating" note from third-party listings is probably stale (the live site works fine), but worth a one-line confirmation with Prime Group.
5. Services Agreement and Liability Agreement placeholders (`[Services Agreement date]`, legal entity name) — still unfilled as of last contact; not blocking, but don't assume they're resolved.
6. If `/prime-group/prepform` needs to be live on `the-marketingverse.com`, this branch needs to be merged to `main` — ask the user first, it's a production push.
