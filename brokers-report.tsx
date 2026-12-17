import React, { useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { ArrowRight, Check, Minus, X, AlertTriangle, Phone } from 'lucide-react';
import './index.css';
import { AbstractBackground } from './components/AbstractBackground';
import { captureAdAttribution, getGHLFormSrc } from './utils/adAttribution';

// Self-filling Tech Stack Savings Report for broker leads.
// The GHL workflow sends a link like:
//   /brokers/report?n={{contact.first_name}}&b={{contact.company_name}}&size={{contact.size_of_team_or_brokerage}}
//     &spend={{contact.monthly_software_spend}}&tools={{contact.tools_they_pay_for}}
// Everything shown comes from those answers. English only. The savings chart uses the public plan prices
// (Essential $450 up to 10 agents + $149/agent once; Pro $850 incl. 10 agents + $39/agent/mo; $450 brokerage setup). AI agents may be mentioned (Ricky, Dec 17 2026).

const MV_LOGO = '/logo.png';
const MV_LOGO_FALLBACK = 'https://assets.cdn.filesafe.space/CFAAUO2gnPooyim4LdoM/media/6a189e3df58810f313b623a3.png';
const BOOKING_URL = 'https://api.leadconnectorhq.com/widget/booking/8pROsd9gdPhAtmnP5YHd'; // Discovery Call, 45 min
const PHONE_DISPLAY = '(310) 736-0723';
const PHONE_TEL = '+13107360723';

type Cat = 'crm' | 'email' | 'phone' | 'text' | 'calendar' | 'site' | 'social' | 'reviews' | 'connect' | 'esign' | 'mls' | 'accounting' | 'ads';

const CAT: Record<Cat, { label: string; keep: boolean }> = {
  crm: { label: 'CRM and pipelines', keep: false },
  email: { label: 'Email campaigns', keep: false },
  phone: { label: 'Phone calls', keep: false },
  text: { label: 'Texting', keep: false },
  calendar: { label: 'Scheduling', keep: false },
  site: { label: 'Website and landing pages', keep: false },
  social: { label: 'Social scheduling', keep: false },
  reviews: { label: 'Review requests', keep: false },
  connect: { label: 'Connecting tools', keep: false },
  ads: { label: 'Ads and lead capture', keep: false },
  esign: { label: 'Contracts and e-sign', keep: false },
  mls: { label: 'MLS and IDX search', keep: true },
  accounting: { label: 'Accounting', keep: true },
};

// Known tools. Matching is by keyword, case-insensitive. Prices only where checked
// against the vendor's public page (Dec 17, 2026).
const KNOWN: { name: string; cat: Cat; keys: string[]; price?: string }[] = [
  { name: 'Follow Up Boss', cat: 'crm', keys: ['follow up boss', 'followupboss', 'fub'], price: 'from $69 per user a month (list price)' },
  { name: 'Lofty', cat: 'crm', keys: ['lofty', 'chime'] },
  { name: 'kvCORE / BoldTrail', cat: 'crm', keys: ['kvcore', 'kv core', 'boldtrail', 'inside real estate'] },
  { name: 'BoomTown', cat: 'crm', keys: ['boomtown', 'boom town'] },
  { name: 'Sierra Interactive', cat: 'crm', keys: ['sierra'] },
  { name: 'Wise Agent', cat: 'crm', keys: ['wise agent', 'wiseagent'] },
  { name: 'Brivity', cat: 'crm', keys: ['brivity'] },
  { name: 'CINC', cat: 'crm', keys: ['cinc'] },
  { name: 'Real Geeks', cat: 'crm', keys: ['real geeks', 'realgeeks'] },
  { name: 'LionDesk', cat: 'crm', keys: ['liondesk', 'lion desk'] },
  { name: 'Salesforce', cat: 'crm', keys: ['salesforce'] },
  { name: 'HubSpot', cat: 'crm', keys: ['hubspot'] },
  { name: 'Zoho', cat: 'crm', keys: ['zoho'] },
  { name: 'Pipedrive', cat: 'crm', keys: ['pipedrive'] },
  { name: 'Monday.com', cat: 'crm', keys: ['monday'] },
  { name: 'Mailchimp', cat: 'email', keys: ['mailchimp', 'mail chimp'] },
  { name: 'Constant Contact', cat: 'email', keys: ['constant contact'] },
  { name: 'Market Leader', cat: 'crm', keys: ['market leader'] },
  { name: 'Homebot', cat: 'email', keys: ['homebot'] },
  { name: 'RingCentral', cat: 'phone', keys: ['ringcentral', 'ring central'] },
  { name: 'Dialpad', cat: 'phone', keys: ['dialpad'] },
  { name: 'Grasshopper', cat: 'phone', keys: ['grasshopper'] },
  { name: 'Google Voice', cat: 'phone', keys: ['google voice'] },
  { name: 'Mojo Dialer', cat: 'phone', keys: ['mojo'] },
  { name: 'Vulcan7', cat: 'phone', keys: ['vulcan'] },
  { name: 'Phone system', cat: 'phone', keys: ['phone', 'dialer', 'voip'] },
  { name: 'Texting app', cat: 'text', keys: ['sms', 'texting', 'text app', 'textline', 'simpletexting'] },
  { name: 'Calendly', cat: 'calendar', keys: ['calendly'] },
  { name: 'Scheduling tool', cat: 'calendar', keys: ['calendar', 'scheduling', 'acuity'] },
  { name: 'Website', cat: 'site', keys: ['website', 'wix', 'squarespace', 'wordpress', 'placester', 'landing page'] },
  { name: 'Hootsuite', cat: 'social', keys: ['hootsuite'] },
  { name: 'Buffer', cat: 'social', keys: ['buffer'] },
  { name: 'Later', cat: 'social', keys: ['later.com', 'later app'] },
  { name: 'Social media tool', cat: 'social', keys: ['social'] },
  { name: 'Birdeye', cat: 'reviews', keys: ['birdeye'] },
  { name: 'Podium', cat: 'reviews', keys: ['podium'] },
  { name: 'Zapier', cat: 'connect', keys: ['zapier'], price: '$103.50 a month on the Team plan (list price)' },
  { name: 'Canva', cat: 'social', keys: ['canva'] },
  { name: 'Facebook / Meta ads', cat: 'ads', keys: ['facebook ads', 'meta ads', 'ads manager'] },
  { name: 'Zillow Premier Agent', cat: 'ads', keys: ['zillow'] },
  { name: 'dotloop', cat: 'esign', keys: ['dotloop', 'dot loop'], price: '$31.99 per agent a month (list price)' },
  { name: 'SkySlope', cat: 'esign', keys: ['skyslope', 'sky slope'] },
  { name: 'Form Simplicity', cat: 'esign', keys: ['form simplicity', 'formsimplicity'] },
  { name: 'DocuSign', cat: 'esign', keys: ['docusign'] },
  { name: 'Brokermint', cat: 'esign', keys: ['brokermint'] },
  { name: 'Lone Wolf', cat: 'esign', keys: ['lone wolf', 'lonewolf', 'transactiondesk'] },
  { name: 'Transaction management', cat: 'esign', keys: ['transaction', 'e-sign', 'esign'] },
  { name: 'MLS / IDX', cat: 'mls', keys: ['mls', 'idx', 'matrix', 'stellar', 'flexmls'] },
  { name: 'QuickBooks', cat: 'accounting', keys: ['quickbooks', 'quick books'] },
  { name: 'Email tool', cat: 'email', keys: ['email', 'newsletter'] },
  { name: 'CRM', cat: 'crm', keys: ['crm'] },
];

const SPEND: Record<string, [number, number] | null> = {
  'under $500': [0, 500],
  '$500–$1,500': [500, 1500],
  '$1,500–$3,000': [1500, 3000],
  '$3,000+': [3000, 0],
};

const norm = (s: string) => s.toLowerCase().replace(/[-‐‑–—]/g, '–').replace(/\s+/g, ' ').trim();

function parseSpend(raw: string): [number, number] | null {
  const k = norm(raw).replace(/–/g, '–');
  for (const key of Object.keys(SPEND)) if (norm(key) === k) return SPEND[key];
  if (/under/.test(k)) return SPEND['under $500'];
  if (/3,?000\+/.test(k)) return SPEND['$3,000+'];
  if (/1,?500.*3,?000/.test(k)) return SPEND['$1,500–$3,000'];
  if (/500.*1,?500/.test(k)) return SPEND['$500–$1,500'];
  return null;
}

const money = (n: number) => '$' + n.toLocaleString('en-US');

type Found = { name: string; cat: Cat; price?: string; raw: string };

function parseTools(raw: string): { found: Found[]; other: string[] } {
  const parts = raw.split(/[,;\n/+&]|\band\b/i).map(p => p.trim()).filter(Boolean);
  const found: Found[] = [];
  const other: string[] = [];
  const seen = new Set<string>();
  for (const part of parts) {
    const low = part.toLowerCase();
    const hit = KNOWN.find(t => t.keys.some(k => low.includes(k)));
    if (hit) {
      if (!seen.has(hit.name)) { seen.add(hit.name); found.push({ name: hit.name, cat: hit.cat, price: hit.price, raw: part }); }
    } else if (part.length > 1 && part.length < 60) {
      other.push(part);
    }
  }
  return { found, other };
}

function overlaps(found: Found[]): string[] {
  const has = (c: Cat) => found.some(f => f.cat === c);
  const count = (c: Cat) => found.filter(f => f.cat === c).length;
  const out: string[] = [];
  (Object.keys(CAT) as Cat[]).forEach(c => {
    if (count(c) > 1 && !CAT[c].keep) out.push(`You listed ${count(c)} tools for ${CAT[c].label.toLowerCase()}. That job is being paid for more than once.`);
  });
  if (has('crm') && has('email')) out.push('Most CRMs already send email campaigns, so a separate email tool often pays for the same job twice.');
  if (has('phone') && has('text')) out.push('Calls and texts live in two tools, so a lead\'s conversation is split in two places.');
  if (has('crm') && (has('phone') || has('text'))) out.push('Calls and texts happen outside the CRM, so follow-up history depends on someone copying it over.');
  if (has('connect')) out.push('Zapier is a subscription that exists only to make your other tools talk to each other.');
  return out;
}

const SIZE_LABEL: Record<string, string> = { '1-5': '1–5 agents', '5-30': '5–30 agents', '30-100': '30–100 agents', '>100': '100+ agents' };

function readParams() {
  const p = new URLSearchParams(window.location.search);
  const clean = (k: string) => (p.get(k) || '').replace(/\{\{.*?\}\}/g, '').trim();
  return { first: clean('n'), brokerage: clean('b'), size: clean('size'), spend: clean('spend'), tools: clean('tools') };
}

const CursorFix: React.FC = () => (
  <style>{`*, *::before, *::after { cursor: auto !important; } a, button, [role="button"], summary { cursor: pointer !important; }`}</style>
);

const BookingModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label="Book a time">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden" style={{ height: '92vh', maxHeight: 860 }} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600"><X size={15} /></button>
        <iframe src={getGHLFormSrc(BOOKING_URL)} style={{ width: '100%', height: '100%', border: 'none' }} title="Book a time" />
      </div>
    </div>
  );
};

const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-5">{children}</h2>
);

const COVERS = ['Contracts and e-sign', 'CRM and pipelines', 'Texting and email campaigns', 'Phone calls and missed-call text back', 'Calendars and booking links', 'Forms and landing pages', 'Review requests (Google and Facebook)', 'Social media scheduling', 'Automated follow-up', 'Agent onboarding and branded agent pages'];

// Savings model. Midpoint of the spend range the lead picked, compared with the plan we would
// recommend for their size: Essential up to 10 agents, Pro above. Agent count = a typical value for the band.
const SETUP = 450;
const AGENTS: Record<string, number> = { '1-5': 4, '5-30': 15, '30-100': 50, '>100': 100 };
function savingsModel(spend: [number, number] | null, size: string) {
  if (!spend) return null;
  const current = spend[1] ? (spend[0] + spend[1]) / 2 : spend[0];
  const n = AGENTS[size.replace(/\s/g, '')] ?? 15;
  const plan = n <= 10
    ? { name: 'Essential', monthly: 450, oneTime: SETUP + 149 * n, n }
    : { name: 'Pro', monthly: 850 + (n - 10) * 39, oneTime: SETUP, n };
  if (current <= plan.monthly) return null;
  const at = (m: number) => current * m - (plan.oneTime + plan.monthly * m);
  return { current, plan, y1: at(12), y3: at(36) };
}

const SavingsChart: React.FC<{ current: number; plan: number; oneTime: number }> = ({ current, plan, oneTime }) => {
  const W = 640, H = 260, L = 64, R = 44, T0 = 20, B = 36, months = 36;
  const max = Math.max(current * months, oneTime + plan * months);
  const x = (m: number) => L + (m / months) * (W - L - R);
  const y = (v: number) => T0 + (1 - v / max) * (H - T0 - B);
  const pts = (f: (m: number) => number) => Array.from({ length: months + 1 }, (_, m) => `${x(m).toFixed(1)},${y(f(m)).toFixed(1)}`);
  const cur = (m: number) => current * m;
  const be = (m: number) => oneTime + plan * m;
  const area = `M${pts(cur).join(' L')} L${pts(be).reverse().join(' L')} Z`;
  const ticks = [0, 12, 24, 36];
  const k = (v: number) => v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${Math.round(v)}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Cumulative software cost over 36 months: current tools compared with one system">
      {[0, 0.5, 1].map(f => (
        <g key={f}>
          <line x1={L} x2={W - R} y1={y(max * f)} y2={y(max * f)} stroke="#e5e5e5" />
          <text x={L - 10} y={y(max * f) + 4} textAnchor="end" fontSize="12" fill="#737373">{k(max * f)}</text>
        </g>
      ))}
      {ticks.map(m => <text key={m} x={x(m)} y={H - 12} textAnchor="middle" fontSize="12" fill="#737373">{m === 0 ? 'Today' : `Month ${m}`}</text>)}
      <path d={area} fill="#6366f1" opacity="0.10" />
      <path d={`M${pts(cur).join(' L')}`} fill="none" stroke="#0a0a0a" strokeWidth="2.5" />
      <path d={`M${pts(be).join(' L')}`} fill="none" stroke="#6366f1" strokeWidth="2.5" />
      <text x={x(months) - 4} y={y(cur(months)) - 8} textAnchor="end" fontSize="12" fontWeight="600" fill="#0a0a0a">Your current tools</text>
      <text x={x(months) - 4} y={y(be(months)) + 18} textAnchor="end" fontSize="12" fontWeight="600" fill="#6366f1">One system</text>
    </svg>
  );
};

const AI_ITEMS = ['Customer support that answers questions any time', 'Lead generation from your website, ads and social', 'Qualifying new leads with your own questions', 'Booking appointments straight into your agents\' calendars'];

function ReportPage() {
  const [booking, setBooking] = useState(false);
  const close = React.useCallback(() => setBooking(false), []);
  useEffect(() => { captureAdAttribution(); }, []);

  const d = useMemo(readParams, []);
  const { found, other } = useMemo(() => parseTools(d.tools), [d.tools]);
  const lap = useMemo(() => overlaps(found), [found]);
  const spend = parseSpend(d.spend);
  const replace = found.filter(f => !CAT[f.cat].keep);
  const keep = found.filter(f => CAT[f.cat].keep);
  const sizeLabel = SIZE_LABEL[d.size.replace(/\s/g, '')] || d.size;
  const name = d.brokerage || 'Your brokerage';
  const today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const model = savingsModel(spend, d.size);
  const yearly = spend ? (spend[1] ? `${money(spend[0] * 12)}–${money(spend[1] * 12)}` : `${money(spend[0] * 12)}+`) : null;
  const monthly = spend ? (spend[1] ? (spend[0] ? `${money(spend[0])}–${money(spend[1])}` : `under ${money(spend[1])}`) : `${money(spend[0])}+`) : null;

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#0a0a0a] antialiased" style={{ fontFamily: "'Geist', ui-sans-serif, system-ui, sans-serif" }}>
      <CursorFix />
      <AbstractBackground />
      <div className="relative z-10 px-4 py-8 md:py-14">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <a href="/brokers" aria-label="Marketingverse"><img src={MV_LOGO} alt="Marketingverse" className="h-8 w-auto" onError={e => { (e.currentTarget as HTMLImageElement).src = MV_LOGO_FALLBACK; }} /></a>
            <button onClick={() => setBooking(true)} className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-semibold hover:bg-neutral-800">Book the walkthrough</button>
          </div>

          <article className="bg-white rounded-[2rem] shadow-[0_30px_80px_-30px_rgba(10,10,10,0.25)] p-6 md:p-12">
            <header className="mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-3">Tech Stack Savings Report · {today}</p>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.05]">
                {name}{sizeLabel && <>, <span className="font-serif font-normal italic text-indigo-600">{sizeLabel}</span></>}
              </h1>
              {d.first && <p className="mt-4 text-lg text-neutral-500">Prepared for {d.first} by the Marketingverse team in Miami.</p>}
            </header>

            {/* Headline numbers */}
            <section className="grid sm:grid-cols-3 gap-3 mb-12">
              <div className="rounded-2xl bg-neutral-50 p-5">
                <p className="text-xs font-semibold text-neutral-500 mb-1">You told us you spend</p>
                <p className="text-2xl font-bold">{monthly ? `${monthly}` : 'Not sure yet'}</p>
                <p className="text-xs text-neutral-400 mt-1">{monthly ? 'a month on software' : 'we\'ll add it up with you'}</p>
              </div>
              <div className="rounded-2xl bg-neutral-50 p-5">
                <p className="text-xs font-semibold text-neutral-500 mb-1">That's a year of</p>
                <p className="text-2xl font-bold">{yearly || '—'}</p>
                <p className="text-xs text-neutral-400 mt-1">before add-ons and fees</p>
              </div>
              <div className="rounded-2xl bg-indigo-50 p-5">
                <p className="text-xs font-semibold text-indigo-500 mb-1">Overlaps found</p>
                <p className="text-2xl font-bold text-indigo-700">{lap.length}</p>
                <p className="text-xs text-indigo-400 mt-1">from the tools you listed</p>
              </div>
            </section>

            {/* Stack */}
            <section className="mb-12">
              <H2>What you pay for today</H2>
              {found.length + other.length === 0 ? (
                <p className="text-neutral-500">You didn't list your tools yet. Reply to our text with them, or bring the list to the call, and we'll fill this in together.</p>
              ) : (
                <div className="divide-y divide-neutral-100 border-y border-neutral-100">
                  {found.map(f => (
                    <div key={f.name} className="flex items-start justify-between gap-4 py-3.5">
                      <div className="min-w-0">
                        <p className="font-semibold">{f.name}</p>
                        <p className="text-sm text-neutral-500">{CAT[f.cat].label}{f.price ? ` · ${f.price}` : ''}</p>
                      </div>
                      <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${CAT[f.cat].keep ? 'bg-neutral-100 text-neutral-600' : 'bg-black text-white'}`}>{CAT[f.cat].keep ? 'Keep' : 'Covered'}</span>
                    </div>
                  ))}
                  {other.map(o => (
                    <div key={o} className="flex items-start justify-between gap-4 py-3.5">
                      <div className="min-w-0"><p className="font-semibold">{o}</p><p className="text-sm text-neutral-500">We'll check this one with you</p></div>
                      <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">To review</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Overlaps */}
            {lap.length > 0 && (
              <section className="mb-12">
                <H2>Where you may be paying twice</H2>
                <ul className="space-y-3">
                  {lap.map(l => (
                    <li key={l} className="flex gap-3 text-neutral-700"><AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />{l}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Extras */}
            <section className="mb-12">
              <H2>Extras worth checking on your invoices</H2>
              <p className="text-neutral-500 mb-4">The listed price is rarely the full bill. These often sit on separate lines:</p>
              <div className="grid sm:grid-cols-2 gap-2">
                {['Extra users added as the team grew', 'Text message credits', 'IDX website hosting', 'Lead generation add-ons', 'Setup or onboarding fees', 'Annual contracts that renew automatically'].map(x => (
                  <p key={x} className="rounded-xl bg-neutral-50 px-4 py-3 text-sm text-neutral-700">{x}</p>
                ))}
              </div>
            </section>

            {/* Covers / keep */}
            <section className="mb-12 grid md:grid-cols-[1.3fr_1fr] gap-8">
              <div>
                <H2>What one connected system covers</H2>
                {replace.length > 0 && <p className="text-neutral-500 mb-4">From your list: <span className="text-neutral-900 font-medium">{replace.map(r => r.name).join(', ')}</span>.</p>}
                <ul className="space-y-2">
                  {COVERS.map(c => <li key={c} className="flex gap-2.5 items-center text-neutral-700"><span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center shrink-0"><Check size={11} /></span>{c}</li>)}
                </ul>
              </div>
              <div>
                <H2>What you should keep</H2>
                <p className="text-neutral-500 mb-4">So nothing breaks:</p>
                <ul className="space-y-2">
                  {(keep.length ? keep.map(k => `${CAT[k.cat].label}: ${k.name}`) : ['MLS and IDX search', 'Accounting and payroll']).map(k => (
                    <li key={k} className="flex gap-2.5 items-center text-neutral-700"><span className="w-5 h-5 rounded-full bg-neutral-100 text-neutral-500 flex items-center justify-center shrink-0"><Minus size={11} /></span>{k}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Savings over time */}
            {model && (
              <section className="mb-12">
                <H2>What you could save over time</H2>
                <p className="text-neutral-500 mb-6">If the tools marked Covered move into one system on the {model.plan.name} plan with about {model.plan.n} agent accounts ({money(model.plan.monthly)} a month plus {money(model.plan.oneTime)} one-time setup), the difference adds up every month.</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="rounded-2xl bg-indigo-50 p-5"><p className="text-xs font-semibold text-indigo-500 mb-1">Year 1</p><p className="text-2xl font-bold text-indigo-700">{money(Math.round(model.y1))}</p></div>
                  <div className="rounded-2xl bg-indigo-50 p-5"><p className="text-xs font-semibold text-indigo-500 mb-1">Over 3 years</p><p className="text-2xl font-bold text-indigo-700">{money(Math.round(model.y3))}</p></div>
                </div>
                <SavingsChart current={model.current} plan={model.plan.monthly} oneTime={model.plan.oneTime} />
                <p className="text-xs text-neutral-400 mt-3">Estimate. Uses the middle of the spend range you picked ({money(model.current)} a month) and a typical agent count for your team size. Tools you keep, like MLS dues, lower it. We confirm real numbers on the call.</p>
              </section>
            )}

            {/* AI agents */}
            <section className="mb-12 rounded-[1.5rem] border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-6 md:p-8">
              <H2>AI agents that work while your team sleeps</H2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {AI_ITEMS.map(a => <li key={a} className="flex gap-2.5 text-neutral-700"><span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5"><Check size={11} /></span>{a}</li>)}
              </ul>
            </section>

            {/* Hidden cost */}
            <section className="mb-12">
              <H2>The cost that isn't on an invoice</H2>
              <ul className="space-y-3 text-neutral-700">
                <li><b>Leads copied by hand.</b> When tools don't talk to each other, someone retypes contacts or misses them.</li>
                <li><b>Leads that leave with agents.</b> If agents work leads from personal phones or their own CRM, the follow-up history leaves when they do.</li>
                <li><b>No single view of follow-up.</b> Nobody can see in one place who called back and which leads went cold.</li>
              </ul>
            </section>

            {/* Next step */}
            <section className="rounded-[1.5rem] bg-[#0a0a0a] text-white p-7 md:p-10 relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,_rgba(99,102,241,0.35)_0%,_transparent_60%)]" />
              <div className="relative">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">Let's put real numbers on it. <span className="font-serif font-normal italic text-indigo-300">45 minutes.</span></h2>
                <p className="text-neutral-300 mb-6 max-w-xl">We go through your tools line by line, total what you pay today, and tell you honestly whether one system is a fit for your brokerage. No pitch deck.</p>
                <div className="flex flex-wrap gap-3 items-center">
                  <button onClick={() => setBooking(true)} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-semibold hover:bg-neutral-100">Book the walkthrough <ArrowRight size={16} /></button>
                  <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/25 text-white font-medium hover:bg-white/10"><Phone size={15} /> {PHONE_DISPLAY}</a>
                </div>
              </div>
            </section>
          </article>

          <p className="text-center text-xs text-neutral-400 mt-6">Based on the answers you sent us. List prices checked December 2026; your invoices are what count. © {new Date().getFullYear()} Marketingverse · <a href="/privacy-policy" className="underline">Privacy Policy</a></p>
        </div>
      </div>
      <BookingModal open={booking} onClose={close} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><ReportPage /></React.StrictMode>);
