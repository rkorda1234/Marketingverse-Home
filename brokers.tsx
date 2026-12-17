import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import {
  ArrowRight, Plus, Minus, Check, X, FileText, CalendarCheck,
  ArrowRightLeft, Users, ClipboardList, Megaphone, MessageCircle, LayoutDashboard, Smartphone, Share2,
  Target, Mail, Globe, Calendar, Zap, FileSignature, Star, CreditCard, Bot, Phone, Video,
} from 'lucide-react';
import './index.css';
import { AbstractBackground } from './components/AbstractBackground';
import { RevealOnScroll } from './components/RevealOnScroll';
import { captureAdAttribution, getGHLFormSrc } from './utils/adAttribution';

const MV_LOGO = '/logo.png';
const MV_LOGO_FALLBACK = 'https://assets.cdn.filesafe.space/CFAAUO2gnPooyim4LdoM/media/6a189e3df58810f313b623a3.png';
// Discovery Call (45 min), the same calendar the rest of the site uses.
const BOOKING_URL = 'https://api.leadconnectorhq.com/widget/booking/8pROsd9gdPhAtmnP5YHd';

// English only (Ricky, Dec 17 2026). Prices shown (Essential + Pro). AI agents may be mentioned for Broker Engine (Ricky, Dec 17).
const T = {
  navCta: 'Book a call',
  eyebrow: 'Broker Engine · for Florida brokers and team leads',
  h1a: 'One system for your whole brokerage.',
  h1b: 'Not eleven logins.',
  sub: 'CRM, texts, calls, email, reviews and agent onboarding in one platform your brokerage owns. We set it up for you.',
  ctaReport: 'Get my free tech stack report',
  ctaCall: 'Book a call',
  ctaShort: 'Get my free report',
  trust: ['We migrate your contacts', 'Branded pages for your agents', 'Miami-based team'],

  costEyebrow: 'Where the money goes',
  costH2a: 'The price on the pricing page',
  costH2b: 'is rarely the bill.',
  costSub: 'Most real estate CRMs list at $49–$150 per agent a month. Then come the extras:',
  costs: [
    { t: 'Extra users', d: 'Per-seat pricing grows with every agent you add.' },
    { t: 'Text message credits', d: 'Texting is often billed on top, by volume.' },
    { t: 'IDX website hosting', d: 'Search sites are frequently a separate plan.' },
    { t: 'Lead generation add-ons', d: 'Lead packages and ad tools priced on their own.' },
    { t: 'Setup and onboarding fees', d: 'One-time fees before anyone logs in.' },
    { t: 'Annual contracts', d: 'Hard to leave, even when the team stops using it.' },
    { t: 'Zapier to connect it all', d: 'One more subscription, just to make the others talk.' },
  ],
  costNote: 'Typical list prices in 2026. Your report uses your own numbers.',

  caseEyebrow: 'The case study',
  caseBrand: 'Avanti Way',
  caseBody: 'Avanti Way Realty runs on the same Broker Engine platform and content strategy we now offer to independent brokers.',
  caseItems: [
    { icon: Users, t: 'Nurturing leads', d: 'Automated follow-ups and lead routing' },
    { icon: ClipboardList, t: 'Managing operations', d: 'Transactions run through the platform' },
    { icon: Megaphone, t: 'Content that converted', d: 'Ready-made marketing for every agent' },
    { icon: MessageCircle, t: 'Internal communications', d: 'One place for team and agent updates' },
  ],

  cmpEyebrow: 'The real difference',
  cmpH2a: 'Your competitors are automating.',
  cmpH2b: 'Are you keeping up?',
  cmpWithout: 'Without Broker Engine',
  cmpWith: 'With Broker Engine',
  cmpWithoutH: 'Slow, manual, and losing deals.',
  cmpWithH: 'Fast, automated, and scaling.',
  without: [
    'Agents wait hours, sometimes days, to call a new lead back',
    'Manual data entry eats hours every week',
    'Follow-ups fall through the cracks and deals walk out the door',
    'No view of what agents are doing or which leads are hot',
    'Agents chase unqualified leads with no system',
    'Growth means more headcount and more overhead',
  ],
  withBE: [
    'AI agents reply to every new lead in seconds, day or night',
    'Calls, texts and forms log to the CRM automatically',
    'Follow-up sequences keep nurturing every lead until they convert',
    'Live dashboards show what every agent is closing',
    'AI agents qualify leads and book appointments before your agents step in',
    'Grow the brokerage without burning out your team',
  ],

  featEyebrow: 'Everything in one platform',
  featH2a: 'Every tool your brokerage needs.',
  featH2b: 'One login.',
  features: [
    { icon: LayoutDashboard, t: 'Agent dashboards', d: 'Individual logins and lead tracking for every agent.' },
    { icon: Smartphone, t: 'Mobile app', d: 'Manage leads, calls and tasks on the go.' },
    { icon: Share2, t: 'Social planner', d: 'Plan, schedule and post across all channels.' },
    { icon: Target, t: 'Ads launcher', d: 'Launch Facebook and Google ads with live reporting.' },
    { icon: Mail, t: 'Email marketing', d: 'Drag-and-drop newsletters and automated campaigns.' },
    { icon: MessageCircle, t: 'SMS and WhatsApp', d: 'Two-way messaging in one shared inbox.' },
    { icon: Globe, t: 'Website builder', d: 'Landing pages and funnels for every listing.' },
    { icon: Calendar, t: 'Smart calendars', d: 'Online booking and round-robin for teams.' },
    { icon: Zap, t: 'Automations', d: 'Actions triggered by what each lead does.' },
    { icon: FileSignature, t: 'Contracts and e-sign', d: 'Send documents and collect signatures.' },
    { icon: Star, t: 'Reputation', d: 'Review requests that grow your Google rating.' },
    { icon: CreditCard, t: 'Payments', d: 'Send invoices and collect payments.' },
    { icon: Bot, t: 'AI agents', d: 'Answer, qualify and book new leads 24/7.' },
    { icon: Phone, t: 'Phone system', d: 'Business lines with call recording and tracking.' },
    { icon: Video, t: 'TikTok ads', d: 'Leads from TikTok campaigns land in the CRM.' },
    { icon: FileText, t: 'QuickBooks', d: 'Accounting sync for commissions.' },
  ],
  featKeep: 'What usually stays: your MLS and IDX search, and your accounting.',

  showEyebrow: 'See it working',
  showH2a: 'Built on a platform',
  showH2b: 'your agents will use.',
  showcase: [
    { img: 'workflow', w: 1600, h: 1012, t: 'Follow-up that runs itself', d: 'Texts, emails and tasks go out the moment a lead comes in.', points: ['Instant lead follow-up', 'Missed-call text back', 'Tasks for every agent'] },
    { img: 'mobile', w: 717, h: 1540, t: 'Your agents run it from their phone', d: 'Calls, texts, pipeline and calendar in one app.', points: ['Built-in dialer and texting', 'Pipeline on the go', 'Every conversation in one inbox'] },
  ],

  planEyebrow: 'Pricing',
  planH2a: 'One monthly bill.',
  planH2b: 'Not six.',

  planNote: 'Every agent gets their own account inside the brokerage\'s system. One-time $450 brokerage setup on both plans. Texting and calling usage is paid at cost by the agent or the brokerage. Bigger brokerage or want ads managed? Ask about a custom plan on the call.',
  plans: [
    {
      name: 'Essential', price: '$450', tag: 'For brokerages up to 10 agents', seats: '+ $149 one-time setup per agent account',
      features: ['Up to 10 agent accounts', 'CRM, pipelines and one shared inbox', 'Monthly newsletter + 2 email campaigns', '2 SMS campaigns', 'Landing page, 10 forms, 3 calendars', 'Google and Facebook review requests', 'Social media planner', '2 automated workflows'],
      link: 'https://billing.the-marketingverse.com/subscribe/012b590903e576e21bb2f16ffd298a88a7726ba08b65d6ccad482bf477cf719e/CRM_Essential_Brokers',
    },
    {
      name: 'Pro', price: '$850', tag: 'For growing brokerages', seats: '10 agent accounts included, then $39 per agent a month', best: true,
      features: ['Everything in Essential', 'Agent account setup included', 'Branded landing page for your agents', '6 branded emails for your agents', 'WhatsApp in the same inbox', 'Google and Facebook ads reporting', 'Bi-weekly newsletter', '5 workflows, 6 SMS campaigns, unlimited forms'],
      link: 'https://billing.the-marketingverse.com/subscribe/012b590903e576e21bb2f16ffd298a88a7726ba08b65d6ccad482bf477cf719e/CRM_Brokers_Pro',
    },
  ],
  planCta: 'Book a call',
  planBuy: 'or subscribe now',
  planBest: 'Most popular',

  reportEyebrow: 'Free for Florida brokerages',
  reportH2a: 'Your Tech Stack',
  reportH2b: 'Savings Report.',
  reportSub: 'Tell us what you pay for. Your one-page report arrives by text and email in minutes.',
  reportItems: [
    'What your brokerage spends on software every month',
    'Where your tools overlap, and where you pay twice',
    'What one connected system would replace',
    'What you should keep, so nothing breaks',
  ],
  reportNote: 'No cost and no obligation. Built for brokerages and teams with 5 or more agents.',

  howEyebrow: 'How it works',
  howH2a: 'From report',
  howH2b: 'to running.',
  steps: [
    { icon: FileText, t: 'Free report', d: 'What you pay today.' },
    { icon: CalendarCheck, t: '45-minute call', d: 'An honest fit check.' },
    { icon: ArrowRightLeft, t: 'We set it up', d: 'Contacts and pipelines moved over.' },
    { icon: Users, t: 'Agents onboarded', d: 'Branded pages, ready to use.' },
  ],

  teamEyebrow: 'The team',
  teamH2a: 'Real people.',
  teamH2b: 'Right here in Miami.',
  roles: { ricky: 'Founder & CEO', mari: 'Creative Director', nati: 'Project Manager', vale: 'Content Creator', leo: 'Content Creator', adri: 'Marketing Specialist' },

  reviewsEyebrow: 'What our clients say',

  faqEyebrow: 'Questions',
  faqH2a: 'Before you',
  faqH2b: 'book',
  faq: [
    { q: 'Do I have to switch everything at once?', a: 'No. We start with what saves you the most, usually the CRM, texting and email, and move the rest in stages. Your team keeps working the whole time.' },
    { q: 'What happens to my current contacts and pipelines?', a: 'We migrate them for you from your current CRM, including your lead sources, so nothing gets lost and nobody has to retype a contact.' },
    { q: 'Will my agents actually use it?', a: 'That is the point of setting it up for them. Each agent gets a branded page and ready-made follow-ups, and we train your team as part of onboarding.' },
    { q: 'What does it cost?', a: 'Essential is $450 a month for up to 10 agents, plus $149 one-time per agent account. Pro is $850 a month with 10 agents included, then $39 per agent a month, setup included. Both have a one-time $450 brokerage setup. Larger brokerages get a custom plan on the call.' },
    { q: 'Is the report really free?', a: 'Yes. It is one page about your current tools and costs. You keep it whether or not we work together.' },
    { q: 'Who is this for?', a: 'Brokers, broker-owners and team leads with 5 or more agents. If you are an individual agent, our agent services are a better fit.' },
  ],

  finalH2a: 'Add up what your brokerage pays for.',
  finalH2b: 'We\'ll do the math.',
  finalSub: 'One page, in minutes, free.',

  modalTitle: 'Book a time',
  close: 'Close',
  privacy: 'Privacy Policy',
  rights: 'All rights reserved.',
};

const TEAM = [
  { key: 'ricky', name: 'Ricky', img: '/team/ricky.png' },
  { key: 'mari', name: 'Mari', img: '/team/mari.png' },
  { key: 'nati', name: 'Nati', img: '/team/nati.png' },
  { key: 'vale', name: 'Vale', img: '/team/vale.png' },
  { key: 'leo', name: 'Leo', img: '/team/leo.png' },
  { key: 'adri', name: 'Adri', img: '/team/adri.png' },
] as const;

// Sample report card in the hero. Amounts are blurred on purpose: it shows the
// shape of the report, not real numbers.
const SAMPLE_ROWS = [
  { tool: 'CRM', note: 'Overlaps with email tool' },
  { tool: 'Email marketing', note: 'Overlaps with CRM' },
  { tool: 'Phone system', note: '' },
  { tool: 'Texting app', note: 'Overlaps with phone' },
  { tool: 'Scheduling', note: '' },
  { tool: 'Zapier', note: 'Only glues the others' },
];

// ── Cursor fix (the main site hides the system cursor for its custom one) ────
const CursorFix: React.FC = () => (
  <style>{`*, *::before, *::after { cursor: auto !important; } a, button, [role="button"], summary { cursor: pointer !important; }`}</style>
);

// ── Reviews (same GHL widget as the rest of the site) ────────────────────────
const ReviewsWidget: React.FC = () => {
  useEffect(() => {
    const src = 'https://reputationhub.site/reputation/assets/review-widget.js';
    if (!document.querySelector(`script[src="${src}"]`)) {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);
  return (
    <iframe
      className="lc_reviews_widget"
      src="https://reputationhub.site/reputation/widgets/review_widget/CFAAUO2gnPooyim4LdoM"
      frameBorder={0}
      scrolling="no"
      style={{ minWidth: '100%', width: '100%', border: 'none' }}
      title="Google Reviews"
    />
  );
};

// ── Booking modal ─────────────────────────────────────────────────────────────
const BookingModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={T.modalTitle}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden" style={{ height: '92vh', maxHeight: 860 }} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} aria-label={T.close} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 transition-colors">
          <X size={15} />
        </button>
        <iframe src={getGHLFormSrc(BOOKING_URL)} style={{ width: '100%', height: '100%', border: 'none' }} title={T.modalTitle} />
      </div>
    </div>
  );
};

const Eyebrow: React.FC<{ children: React.ReactNode; light?: boolean; center?: boolean }> = ({ children, light, center = true }) => (
  <p className={`text-[11px] font-bold uppercase tracking-[0.25em] mb-4 ${light ? 'text-indigo-300' : 'text-neutral-400'} ${center ? 'text-center' : ''}`}>{children}</p>
);

const FaqItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="mv-glass rounded-2xl">
      <button onClick={() => setOpen(o => !o)} aria-expanded={open} className="w-full flex items-center justify-between gap-4 text-left px-6 py-5">
        <span className="font-semibold text-neutral-900 text-[15px] md:text-base">{q}</span>
        <span className="shrink-0 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
          {open ? <Minus size={15} /> : <Plus size={15} />}
        </span>
      </button>
      {open && <p className="px-6 pb-6 -mt-1 text-neutral-500 leading-relaxed text-[15px]">{a}</p>}
    </div>
  );
};

const SampleReport: React.FC = () => (
  <div className="bg-white rounded-[1.6rem] md:rounded-[2rem] p-6 md:p-9 text-left">
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-1.5">Sample · Tech Stack Savings Report</p>
        <p className="text-xl md:text-2xl font-bold tracking-tight">Your Brokerage, <span className="font-serif font-normal italic text-indigo-600">25 agents</span></p>
      </div>
      <img src={MV_LOGO} alt="" aria-hidden="true" className="h-7 w-auto opacity-80 hidden sm:block" onError={e => { (e.currentTarget as HTMLImageElement).src = MV_LOGO_FALLBACK; }} />
    </div>
    <div className="divide-y divide-neutral-100 border-y border-neutral-100">
      {SAMPLE_ROWS.map(r => (
        <div key={r.tool} className="flex items-center justify-between gap-4 py-3">
          <div className="min-w-0">
            <p className="font-semibold text-[15px]">{r.tool}</p>
            {r.note && <p className="text-xs text-amber-600 font-medium">{r.note}</p>}
          </div>
          <span className="shrink-0 font-mono text-sm text-neutral-700 select-none blur-[5px]" aria-hidden="true">$000/mo</span>
        </div>
      ))}
    </div>
    <div className="mt-5 grid grid-cols-2 gap-3">
      <div className="rounded-2xl bg-neutral-50 px-4 py-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Monthly total</p>
        <p className="font-mono font-bold text-lg select-none blur-[6px]" aria-hidden="true">$0,000</p>
      </div>
      <div className="rounded-2xl bg-indigo-50 px-4 py-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-1">Overlaps found</p>
        <p className="font-bold text-lg text-indigo-700">3 tools</p>
      </div>
    </div>
  </div>
);

// ── Page ──────────────────────────────────────────────────────────────────────
function BrokersPage() {
  const [booking, setBooking] = useState(false);
  const [withBE, setWithBE] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { captureAdAttribution(); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const open = () => setBooking(true);
  const close = React.useCallback(() => setBooking(false), []);

  const PrimaryBtn: React.FC<{ label: string; big?: boolean }> = ({ label, big }) => (
    <button
      onClick={open}
      className={`inline-flex items-center justify-center gap-2 bg-black text-white font-semibold rounded-full hover:shadow-[0_14px_36px_-10px_rgba(0,0,0,.55)] hover:-translate-y-0.5 transition-all ${big ? 'px-8 py-4 text-base' : 'px-6 py-3.5 text-[15px]'}`}
    >
      {label} <ArrowRight size={17} />
    </button>
  );

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#0a0a0a] antialiased" style={{ fontFamily: "'Geist', ui-sans-serif, system-ui, sans-serif" }}>
      <CursorFix />
      <AbstractBackground />

      <div className="relative z-10">
        {/* ── Nav ── */}
        <nav className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? 'mv-glass border-b border-white/40' : ''}`}>
          <div className="max-w-6xl mx-auto px-5 flex items-center justify-between gap-3" style={{ height: 72 }}>
            <a href="/" aria-label="Marketingverse">
              <img src={MV_LOGO} alt="Marketingverse" className="h-9 w-auto" onError={e => { (e.currentTarget as HTMLImageElement).src = MV_LOGO_FALLBACK; }} />
            </a>
            <button onClick={open} className="inline-flex items-center gap-2 bg-black text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-neutral-800 transition-colors">
              {T.navCta}
            </button>
          </div>
        </nav>

        {/* ── Hero ── */}
        <header className="pt-36 md:pt-44 pb-12 md:pb-16 px-5">
          <div className="max-w-4xl mx-auto text-center">
            <RevealOnScroll>
              <span className="inline-flex items-center gap-2 mv-glass rounded-full px-4 py-1.5 text-xs font-semibold text-neutral-600 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                {T.eyebrow}
              </span>
              <h1 className="text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl font-bold tracking-tight mb-6">
                {T.h1a}<br />
                <span className="font-serif font-normal italic text-indigo-600">{T.h1b}</span>
              </h1>
              <p className="text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed mb-10">{T.sub}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
                <PrimaryBtn label={T.ctaReport} big />
                <button onClick={open} className="px-7 py-4 rounded-full font-semibold text-base mv-glass hover:bg-white transition-colors">
                  {T.ctaCall}
                </button>
              </div>
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-500">
                {T.trust.map(x => (
                  <li key={x} className="flex items-center gap-2"><Check size={15} className="text-indigo-500" />{x}</li>
                ))}
              </ul>
            </RevealOnScroll>
          </div>
          <RevealOnScroll>
            <div className="max-w-6xl mx-auto mt-12 md:mt-16 relative">
              <div className="absolute -top-16 -left-10 w-72 h-72 bg-indigo-300/25 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -right-10 w-72 h-72 bg-violet-300/25 rounded-full blur-3xl pointer-events-none" />
              <div className="relative mv-glass rounded-[1.6rem] md:rounded-[2.2rem] p-2 md:p-3">
                <img
                  src="/brokers/pipeline-1600.webp"
                  srcSet="/brokers/pipeline-900.webp 900w, /brokers/pipeline-1600.webp 1600w"
                  sizes="(max-width: 1200px) 100vw, 1150px"
                  width={1600} height={1012}
                  alt="Broker Engine pipeline with every lead by stage"
                  className="w-full h-auto rounded-[1.2rem] md:rounded-[1.7rem] block"
                  fetchPriority="high"
                />
              </div>
              <div className="hidden lg:block absolute -bottom-10 -right-6 w-[360px] shadow-2xl rounded-[2rem] rotate-[1.5deg]">
                <SampleReport />
              </div>
            </div>
          </RevealOnScroll>
        </header>

        {/* ── Case study ── */}
        <section className="py-16 md:py-24 px-5">
          <RevealOnScroll>
            <div className="max-w-6xl mx-auto rounded-[2.5rem] overflow-hidden grid lg:grid-cols-2">
              <div className="bg-[#0a0a0a] text-white p-10 md:p-16 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-600/25 rounded-full blur-[80px] pointer-events-none" />
                <div className="relative">
                  <Eyebrow light center={false}>{T.caseEyebrow}</Eyebrow>
                  <h2 className="text-3xl md:text-5xl font-bold leading-[1.1] mb-3">
                    We helped them grow from <span className="text-indigo-300">500</span> to <span className="text-indigo-300">2,000+</span> agents
                  </h2>
                  <p className="text-xl font-bold tracking-[0.2em] text-neutral-500 uppercase mb-8">{T.caseBrand}</p>
                  <p className="text-neutral-400 leading-relaxed">{T.caseBody}</p>
                </div>
              </div>
              <div className="mv-glass p-10 md:p-16 flex flex-col justify-center gap-6">
                {T.caseItems.map(c => {
                  const Icon = c.icon;
                  return (
                    <div key={c.t} className="flex items-start gap-5">
                      <span className="p-3 rounded-2xl bg-white border border-neutral-100 text-indigo-600 shadow-sm shrink-0"><Icon size={22} /></span>
                      <div><p className="font-bold">{c.t}</p><p className="text-sm text-neutral-500 mt-0.5">{c.d}</p></div>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ── With vs without ── */}
        <section className="py-16 md:py-24 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{T.cmpEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center leading-[1.1] mb-10">
                {T.cmpH2a}<br /><span className="font-serif font-normal italic">{T.cmpH2b}</span>
              </h2>
              <div className="flex justify-center mb-10">
                <div className="mv-glass rounded-2xl p-1.5 inline-flex gap-1">
                  <button onClick={() => setWithBE(false)} className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${!withBE ? 'bg-black text-white' : 'text-neutral-500'}`}>{T.cmpWithout}</button>
                  <button onClick={() => setWithBE(true)} className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${withBE ? 'bg-indigo-600 text-white' : 'text-neutral-500'}`}>{T.cmpWith}</button>
                </div>
              </div>
            </RevealOnScroll>
            <div className="grid md:grid-cols-2 gap-5">
              <div className={`mv-glass rounded-[2rem] p-8 md:p-10 transition-opacity ${withBE ? 'opacity-50' : ''}`}>
                <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold mb-5">{T.cmpWithout}</span>
                <h3 className="text-2xl font-bold mb-6">{T.cmpWithoutH}</h3>
                <ul className="space-y-4">
                  {T.without.map(x => <li key={x} className="flex gap-3 text-neutral-600"><X size={18} className="text-red-400 shrink-0 mt-0.5" />{x}</li>)}
                </ul>
              </div>
              <div className={`rounded-[2rem] p-8 md:p-10 transition-opacity bg-white shadow-xl ${withBE ? '' : 'opacity-50'}`}>
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold mb-5">{T.cmpWith}</span>
                <h3 className="text-2xl font-bold mb-6">{T.cmpWithH}</h3>
                <ul className="space-y-4">
                  {T.withBE.map(x => <li key={x} className="flex gap-3 text-neutral-800"><Check size={18} className="text-indigo-600 shrink-0 mt-0.5" />{x}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Showcase ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{T.showEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center max-w-3xl mx-auto leading-[1.1] mb-14 md:mb-20">
                {T.showH2a} <span className="font-serif font-normal italic text-violet-600">{T.showH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="space-y-16 md:space-y-24">
              {T.showcase.map((b, i) => (
                <div key={b.t} className="grid lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-14 items-center">
                  <RevealOnScroll className={i % 2 ? 'lg:order-2' : ''}>
                    <div className={`mv-glass rounded-[2rem] p-2 md:p-3 ${b.h > b.w ? 'max-w-[300px] mx-auto' : ''}`}>
                      <img src={`/brokers/${b.img}-${b.w}.webp`} width={b.w} height={b.h} loading="lazy" alt={b.t} className="w-full h-auto rounded-[1.5rem] block" />
                    </div>
                  </RevealOnScroll>
                  <RevealOnScroll delay={120} className={i % 2 ? 'lg:order-1' : ''}>
                    <h3 className="text-2xl md:text-4xl font-bold tracking-tight mb-3">{b.t}</h3>
                    <p className="text-lg text-neutral-500 mb-6">{b.d}</p>
                    <ul className="space-y-3">
                      {b.points.map(pt => (
                        <li key={pt} className="flex items-center gap-3 font-medium text-neutral-800">
                          <span className="shrink-0 w-7 h-7 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center"><Check size={14} /></span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </RevealOnScroll>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features grid ── */}
        <section className="py-16 md:py-24 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{T.featEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center leading-[1.1] mb-14">
                {T.featH2a} <span className="font-serif font-normal italic text-violet-600">{T.featH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              {T.features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <RevealOnScroll key={f.t} delay={(i % 4) * 50}>
                    <div className="mv-glass rounded-2xl p-5 md:p-6 text-center h-full">
                      <span className="w-12 h-12 mx-auto bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 text-neutral-800"><Icon size={22} /></span>
                      <p className="font-bold mb-1.5">{f.t}</p>
                      <p className="text-sm text-neutral-500 leading-snug">{f.d}</p>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
            <p className="text-sm text-neutral-500 text-center mt-8">{T.featKeep}</p>
          </div>
        </section>

        {/* ── Hidden costs ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{T.costEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center max-w-3xl mx-auto leading-[1.1] mb-5">
                {T.costH2a} <span className="font-serif font-normal italic">{T.costH2b}</span>
              </h2>
              <p className="text-lg text-neutral-500 leading-relaxed text-center max-w-2xl mx-auto mb-12">{T.costSub}</p>
            </RevealOnScroll>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {T.costs.map((c, i) => (
                <RevealOnScroll key={c.t} delay={(i % 4) * 60}>
                  <div className="mv-glass rounded-2xl p-5 h-full">
                    <p className="flex items-center gap-2 font-semibold text-neutral-900"><Plus size={15} className="text-violet-600 shrink-0" />{c.t}</p>
                  </div>
                </RevealOnScroll>
              ))}
              <RevealOnScroll delay={180}>
                <button onClick={open} className="w-full h-full min-h-[64px] rounded-2xl bg-black text-white p-5 text-left font-semibold flex items-center justify-between gap-3 hover:bg-neutral-800 transition-colors">
                  {T.ctaShort}<ArrowRight size={18} />
                </button>
              </RevealOnScroll>
            </div>
            <p className="text-xs text-neutral-400 text-center mt-6">{T.costNote}</p>
          </div>
        </section>

        {/* ── Pricing ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-5xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{T.planEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-14">
                {T.planH2a} <span className="font-serif font-normal italic text-indigo-600">{T.planH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="grid md:grid-cols-2 gap-5">
              {T.plans.map((pl, i) => (
                <RevealOnScroll key={pl.name} delay={i * 80}>
                  <div className={`relative rounded-[2rem] p-8 md:p-10 h-full flex flex-col ${pl.best ? 'bg-[#0a0a0a] text-white shadow-2xl' : 'mv-glass'}`}>
                    {pl.best && <span className="absolute top-6 right-6 text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500 text-white">{T.planBest}</span>}
                    <p className="text-xl font-bold">{pl.name}</p>
                    <p className={`text-sm mb-6 ${pl.best ? 'text-neutral-400' : 'text-neutral-500'}`}>{pl.tag}</p>
                    <p className="mb-8"><span className="text-5xl font-bold tracking-tight">{pl.price}</span><span className={pl.best ? 'text-neutral-400' : 'text-neutral-500'}> /month</span><span className={`block text-sm mt-1 ${pl.best ? 'text-neutral-400' : 'text-neutral-500'}`}>{pl.seats}</span></p>
                    <ul className="space-y-3 mb-10 flex-1">
                      {pl.features.map(f => (
                        <li key={f} className="flex items-start gap-3">
                          <span className={`shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center ${pl.best ? 'bg-indigo-500 text-white' : 'bg-black text-white'}`}><Check size={11} /></span>
                          <span className={pl.best ? 'text-neutral-200' : 'text-neutral-700'}>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button onClick={open} className={`w-full rounded-full py-4 font-semibold transition-colors ${pl.best ? 'bg-white text-black hover:bg-neutral-100' : 'bg-black text-white hover:bg-neutral-800'}`}>{T.planCta}</button>
                    <a href={pl.link} target="_blank" rel="noopener noreferrer" className={`mt-3 text-center text-sm underline underline-offset-4 ${pl.best ? 'text-neutral-400 hover:text-white' : 'text-neutral-500 hover:text-black'}`}>{T.planBuy}</a>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
            <p className="text-sm text-neutral-500 text-center mt-8 max-w-2xl mx-auto">{T.planNote}</p>
          </div>
        </section>

        {/* ── Free report (dark) ── */}
        <section className="py-12 md:py-20 px-5">
          <RevealOnScroll>
            <div className="max-w-6xl mx-auto rounded-[2.5rem] bg-[#0a0a0a] text-white relative overflow-hidden px-7 py-14 md:px-16 md:py-20">
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,_rgba(99,102,241,0.35)_0%,_transparent_55%)]" />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_bottom_right,_rgba(124,58,237,0.3)_0%,_transparent_55%)]" />
              <div className="absolute inset-0 pointer-events-none opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
              <div className="relative grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div>
                  <Eyebrow light center={false}>{T.reportEyebrow}</Eyebrow>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
                    {T.reportH2a} <span className="font-serif font-normal italic text-indigo-300">{T.reportH2b}</span>
                  </h2>
                  <p className="text-neutral-400 text-lg leading-relaxed mb-8">{T.reportSub}</p>
                  <button onClick={open} className="inline-flex items-center gap-2 bg-white text-black font-semibold rounded-full px-7 py-4 hover:-translate-y-0.5 transition-transform">
                    {T.ctaReport} <ArrowRight size={17} />
                  </button>
                  <p className="text-neutral-500 text-sm mt-4">{T.reportNote}</p>
                </div>
                <ul className="space-y-3">
                  {T.reportItems.map(item => (
                    <li key={item} className="flex gap-4 items-start rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4">
                      <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center"><Check size={14} /></span>
                      <span className="text-neutral-200 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ── How it works ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{T.howEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-14">
                {T.howH2a} <span className="font-serif font-normal italic text-indigo-600">{T.howH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {T.steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <RevealOnScroll key={s.t} delay={i * 80}>
                    <div className="mv-glass mv-lift rounded-3xl p-7 h-full flex flex-col">
                      <div className="flex items-center justify-between mb-6">
                        <span className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Icon size={22} /></span>
                        <span className="text-xs font-bold text-neutral-300 tracking-widest">0{i + 1}</span>
                      </div>
                      <h3 className="text-lg font-bold mb-3 leading-snug">{s.t}</h3>
                      <p className="text-neutral-500 text-[15px] leading-relaxed">{s.d}</p>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Team ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{T.teamEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-12">
                {T.teamH2a} <span className="font-serif font-normal italic text-indigo-600">{T.teamH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
              {TEAM.map((m, i) => (
                <RevealOnScroll key={m.key} delay={i * 60}>
                  <div className="mv-glass mv-lift rounded-3xl p-5 flex flex-col items-center text-center gap-3">
                    <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-white/70 shadow-md">
                      <img src={m.img} alt={m.name} loading="lazy" className="w-full h-full object-cover object-top" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{m.name}</p>
                      <p className="text-neutral-400 text-xs mt-0.5 leading-snug">{T.roles[m.key]}</p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ── Reviews ── */}
        <section className="py-12 md:py-16 px-5">
          <div className="max-w-5xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{T.reviewsEyebrow}</Eyebrow>
              <ReviewsWidget />
            </RevealOnScroll>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-3xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{T.faqEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-12">
                {T.faqH2a} <span className="font-serif font-normal italic text-violet-600">{T.faqH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="space-y-3">
              {T.faq.map(f => <FaqItem key={f.q} q={f.q} a={f.a} />)}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="py-20 md:py-28 px-5">
          <RevealOnScroll>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
                {T.finalH2a} <span className="font-serif font-normal italic text-indigo-600">{T.finalH2b}</span>
              </h2>
              <p className="text-lg text-neutral-500 mb-10">{T.finalSub}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <PrimaryBtn label={T.ctaReport} big />
                <button onClick={open} className="px-7 py-4 rounded-full font-semibold text-base mv-glass hover:bg-white transition-colors">{T.ctaCall}</button>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-neutral-200/70 pt-10 pb-28 sm:pb-10 px-5">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
            <a href="/"><img src={MV_LOGO} alt="Marketingverse" className="h-7 w-auto opacity-70" onError={e => { (e.currentTarget as HTMLImageElement).src = MV_LOGO_FALLBACK; }} /></a>
            <div className="flex items-center gap-5">
              <a href="/privacy-policy" className="hover:text-neutral-700 transition-colors">{T.privacy}</a>
              <span>© {new Date().getFullYear()} Marketingverse. {T.rights}</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile sticky CTA */}
      <div className="sm:hidden fixed bottom-4 inset-x-4 z-30">
        <button onClick={open} className="w-full bg-black text-white font-semibold rounded-full py-4 shadow-[0_14px_36px_-10px_rgba(0,0,0,.6)] flex items-center justify-center gap-2">
          {T.ctaShort} <ArrowRight size={17} />
        </button>
      </div>

      <BookingModal open={booking} onClose={close} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrokersPage />
  </React.StrictMode>
);
