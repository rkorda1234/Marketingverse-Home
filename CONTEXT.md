# Marketingverse Home — Project Context

> **For new Claude sessions:** Read this file first. It captures the full project state so you can continue work without losing context.

---

## Stack & Deployment

- **Framework:** Vite + React + TypeScript + Tailwind CSS
- **Repo:** `rkorda1234/marketingverse-home` on GitHub
- **Production branch:** `main` → auto-deploys to Vercel on push
- **Dev branch:** `claude/brave-meitner-501mll`
- **Commit all changes to `main` and push** (Vercel picks it up automatically)

---

## Security rules for AI features (read before touching Gemini code)

After the Nov 2026 Gemini billing incident (~$800 of abuse), these rules apply:

- **Never put an API key in a `VITE_` variable or in `vite.config.ts` `define`.** Vite copies both into the public
  JavaScript. The old `VoiceBot` did exactly this with `VITE_GEMINI_API_KEY`, which is the most likely cause of the incident.
- Gemini is called **only** from `api/` functions, using the server-only `GEMINI_API_KEY`.
- Every `api/` endpoint that calls a paid API goes through `api/_guard.ts`: same-site only, per-visitor and
  per-instance rate limits, a 16 KB body cap, and generic errors.
- Prompts live on the server (`api/simulate.ts`). The browser sends only a workflow id and the visitor's text.
- Voice (Gemini Live) stays off until it uses short-lived **ephemeral tokens** from a server endpoint. Never send the key to the browser.
- AI features are behind `MAINTENANCE_MODE` flags in `AIBot.tsx` and `WorkflowSimulator.tsx` (currently `true`).

---

## Pages

| File | Route | Description |
|---|---|---|
| `App.tsx` | `/` | Main marketing site |
| `realtors.tsx` | `/realtors` | Realtors-focused landing page |
| `avanti-way.tsx` | `/avanti-way` | Avanti Way brokerage landing page |

---

## Key Components

### `VideoCard` (defined inline in each page — not a shared file yet)
Click-to-play Vimeo embed. Fetches thumbnail from Vimeo oEmbed API.

```tsx
const VideoCard: React.FC<{ id: string; label: string }> = ({ id, label }) => {
  const [playing, setPlaying] = React.useState(false);
  const [thumb, setThumb] = React.useState<string | null>(null);
  React.useEffect(() => {
    fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}&width=800`)
      .then(r => r.json())
      .then(d => { if (d.thumbnail_url) setThumb(d.thumbnail_url.replace(/_\d+x\d+/, '_1280')); })
      .catch(() => {});
  }, [id]);
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg bg-neutral-900 cursor-pointer group"
      style={{ aspectRatio: '16/9' }} onClick={() => setPlaying(true)}>
      {playing ? (
        <iframe src={`https://player.vimeo.com/video/${id}?autoplay=1`}
          allow="autoplay; fullscreen; picture-in-picture" allowFullScreen
          style={{ width: '100%', height: '100%', border: 'none', display: 'block' }} title={label} />
      ) : (
        <>
          {thumb && <img src={thumb} alt={label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
              <svg className="w-7 h-7 text-black ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
```

### `RevealOnScroll`
Import path: `./components/RevealOnScroll`
Wraps any section in a scroll-triggered fade-in animation.

### `N8NWorkflowVisualizer`
Path: `components/N8NWorkflowVisualizer.tsx`
AI automation section heading (line ~161): `"Built in your own Claude Environment"`

---

## Vimeo Video IDs (used on all three pages)

| ID | Label |
|---|---|
| `1248791465` | Property Walkthrough |
| `1248791476` | Cinematic Tour |
| `1248791446` | Listing Showcase |
| `1248791433` | Property Tour |
| `1248791432` | Property Highlight |
| `1248791530` | Behind the Scenes |

**Grid layout:** 3 columns × 2 rows (`grid-cols-1 md:grid-cols-3`), 6 videos total.

---

## Google Drive Photo IDs

### Photography Package Cover Images
| Package | Drive ID |
|---|---|
| Sunrise ($225) | `1T9LtrZBNGuO9VinpE974c93QHomdoOec` |
| Noon ($415) | `1IJ39COxE96f9a9fuLqNbEAvLnqF1tzII` |
| Twilight ($450) | `1rGPM5ye01q__8JYcfDEzhiS1uNgRKZfi` |

Drive thumbnail URL pattern: `https://drive.google.com/thumbnail?id=${id}&sz=w800`

### Listing Photo Gallery (12 photos, masonry layout `columns-2 md:columns-3`)
```
1eAA9WIKkYpj_ugp8Uhyt38uPeLz3b8zs
1IGjM4lHxBbxfri4DEZx98r6sIM2byiCc
1pNghgOHL8VjB2K06ixkDBEFlJ1EKDI6k
1vkP4kJykb8MqiT6b8QnRp5ckFoLicQ7Y
1K3rez-02C1NqIDwa8H2kcQK7Ql4_sEpe
1kD7NwgNWRXMtudHSeTHOB3B6358_dW4R
1DTSMBxW7jCJH0GoAUIa5VmfEXwqNr3G6
1lgatZBGFFXc_rlbO2LExqJ6W_jGivvaq
1YVLGAGxS2DWIcqnRFnqW5_YghAsZSXiR
1BVS-He5FoUUzVCk7kqUKMFkKt31s-x1_
1-DiMbkMyqkRxDb-fNiA-WQQM9zp7iW1O
1SLkRLG21OoWGrbml3QWROZEfc_gOeou7
```

### Headshot Gallery (8 photos, 4-column grid)
```
1X-knZV-nrXcd1je5WoX5Y8YDRghLtzEP
1MSrtaukT099U0oiiamD9do6vGTkf_qb8
1wHmTzucCH677706tLQ80ybxE6Ta5yQ0j
1ik_ekfGFnFhzDdsMKhyn8niyoUZX0YZ6
1vEWWbZ9pkwOfI0LuNxNLKnsxqbH15f0x
1UxUW6PSzWhrADo50AgxICTHDkvN07wNB
1RvSzzlaRp5TrXBW3WWQcLs57sc3v-6R6
1IXafeeW71y94ixnDSDCBveaGszqBYKMx
```

---

## External URLs

| Purpose | URL |
|---|---|
| Listing photography order page | `https://shop.mylisting.pro/Marketingverse` |
| Headshots booking (links to /realtors) | `/realtors` |

---

## App.tsx (`/`) — Key Sections

- **Contact section:** YouTube button removed (no YouTube account)
- **For Agents section:**
  - Shows 3 cards on load (Social Media, Photography, Headshots)
  - `agentTab` initial state = `null` → no tab content renders until a card is clicked
  - `id="agent-tab-content"` div sits below the cards grid (scroll target)
  - Tab type: `'social' | 'photography' | 'headshots' | null`
- **AI Automation section:** Heading = "Built in your own Claude Environment"
- **Cinematic Property Tours:** 6 Vimeo videos in 3×2 grid using `VideoCard`
- **Listing Photography packages:** 3 cards (Sunrise/Noon/Twilight), no per-card buttons
  - Single CTA below cards → `https://shop.mylisting.pro/Marketingverse`

---

## realtors.tsx (`/realtors`) — Key Sections

- Same 6 Vimeo videos in 2-column grid (effectively 3×2)
- Listing Photography packages: same 3 cards structure
- Single CTA below cards → `https://shop.mylisting.pro/Marketingverse`
- Required import: `import { ArrowRight } from 'lucide-react';`

---

## avanti-way.tsx (`/avanti-way`) — Key Sections

### Nav items (in order)
1. Social Media
2. AI Integrations
3. Listing Photography → `scrollToSection('photography')`
4. Headshots → `scrollToSection('headshots')`

### Section order in render
```
<Hero />
<AskVerseBot />
<ListingPhotography />   {/* id="photography" */}
<HeadshotsSection />     {/* id="headshots" */}
<ClientWins />
```

### ListingPhotography section (`id="photography"`)
- 3 package cards: Sunrise $225 / Noon $415 / Twilight $450
- Overage note: properties over 2,400 sq ft
- Pay at Close banner
- 12-photo masonry gallery (Drive IDs above)
- 6-video Vimeo grid
- Single CTA → `https://shop.mylisting.pro/Marketingverse`

### HeadshotsSection (`id="headshots"`)
- $185 session card with features list
- Links to `/realtors`
- 8-photo headshot gallery in 4-column grid (Drive IDs above)
- CTA "Book a Headshot Session" → `/realtors`

---

## Conventions

- **No per-card order buttons** — all listing photography sections use a single centered CTA button below the cards grid
- **RevealOnScroll** wraps major sections for scroll animations
- **Drive thumbnails:** `https://drive.google.com/thumbnail?id=${id}&sz=w800`
- **Vimeo embeds:** `https://player.vimeo.com/video/${id}?autoplay=1`
- **Vimeo oEmbed:** `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}&width=800`
- Smooth scroll utility in avanti-way.tsx: `scrollToSection(id: string)`

---

## Git History (recent)

- `717bb4b` — Replace per-card order buttons with single CTA across all listing photography sections
- Earlier: Vimeo VideoCard, 6-video grid, avanti-way listing photography + headshots sections, nav items, agent tab collapse

---

*Last updated: 2026-12-01*
