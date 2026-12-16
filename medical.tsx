import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import {
  ArrowRight, Camera, Gift, MessageCircle, Megaphone, Languages, Users, ShieldCheck,
  CalendarCheck, Eye, Plus, Minus, Check,
} from 'lucide-react';
import './index.css';
import { AbstractBackground } from './components/AbstractBackground';
import { RevealOnScroll } from './components/RevealOnScroll';
import { captureAdAttribution, getGHLFormSrc } from './utils/adAttribution';

const MV_LOGO = '/logo.png';
const MV_LOGO_FALLBACK = 'https://assets.cdn.filesafe.space/CFAAUO2gnPooyim4LdoM/media/6a189e3df58810f313b623a3.png';
// Same booking calendar the rest of the site uses. Swap for a dedicated
// medical calendar or a GHL form here if one is created later.
const BOOKING_URL = 'https://api.leadconnectorhq.com/widget/booking/8pROsd9gdPhAtmnP5YHd';
const LANG_KEY = 'mv_lang';

type Lang = 'en' | 'es';

// ── Copy (EN + ES as separate versions; never mixed in one string) ────────────
const COPY = {
  en: {
    navCta: 'Book a call',
    eyebrow: 'For Miami med spas & dental practices',
    h1a: 'Stop paying for leads.',
    h1b: 'Start filling your calendar.',
    heroAlt: 'Patient smiling during a facial treatment at a med spa',
    stepAlts: ['Doctor filming a video for her practice', 'Doctor talking with a new patient', 'Front desk answering a patient call', 'Dental patient happy with her new smile'],
    finalAlt: 'Woman on her phone at home in the evening',
    sub: 'We run your content, patient magnets, instant follow-up and Meta ads as one system, and we report on one number: booked consults.',
    ctaReport: 'Get my free competitor ad report',
    ctaCall: 'Book a call',
    ctaShort: 'Get my free ad report',
    trust: ['English & Spanish', 'In-person content shoots', 'Patient-safe forms'],

    probEyebrow: 'The real problem',
    probH2a: "Most practices don't have a lead problem.",
    probH2b: 'They have a follow-up problem.',
    problems: [
      { t: 'The same ad as everyone else', d: "Scroll the Miami ads running today: the same discount, the same stock photo, the same \"limited spots.\" Patients can't tell you apart, so they pick the cheapest." },
      { t: 'The 8 PM message', d: 'Patients message when they are ready, often at night, and often to three practices at once. Whoever answers first usually gets the appointment.' },
      { t: 'Leads, not patients', d: "A report full of clicks and form fills doesn't pay rent. Consults on the calendar do." },
    ],

    foundEyebrow: 'What we found in Miami',
    foundH2a: 'Every ad on Facebook and Instagram',
    foundH2b: 'is public.',
    foundSub: 'So we read them. We went through the med spa and dental ads running in Miami right now. Here is what stood out.',
    findings: [
      'Most of them lead with a discount. Same price point, same photo.',
      'One Miami med spa has run the same ad for over 9 months. Ads that don\'t book get turned off long before that.',
      'The ads that last tend to answer a real question patients have, like "does it hurt?" or "does it work?"',
      'Almost nobody gives patients something useful before the discount. That is the gap.',
    ],

    howEyebrow: 'The system',
    howH2a: 'Four parts.',
    howH2b: 'One team.',
    steps: [
      { t: 'Content that earns trust', d: 'We come to your practice and shoot real content with you and your team. No stock photos. Patients see who they will meet before they book.' },
      { t: 'A reason to reach out', d: 'A lead magnet your patients actually want: a 60-second treatment quiz, an honest price menu, or a first-to-know list for specials. Value first, discount second.' },
      { t: 'An answer in under a minute', d: 'Every DM, form and missed call gets a reply in under a minute, in English or Spanish, day or night, with a link straight to your calendar.' },
      { t: 'Ads that bring the right patients', d: "Meta ads built from what is already working in your area, then tested and adjusted every week." },
    ],
    monthly: 'Every month you get one report: booked consults, where they came from, and what your competitors are running now.',

    whyEyebrow: 'Built for practices',
    whyH2a: 'What makes it',
    whyH2b: 'different',
    why: [
      { t: 'Bilingual by default', d: 'Every message is written in English and in Spanish, as separate versions. Each patient gets the one they chose.' },
      { t: 'Real shoots in Miami', d: 'Our team films at your practice. Your patients see your space, your staff and your results.' },
      { t: 'One team, not four vendors', d: 'Content, ads, follow-up and reporting under one roof, so nothing falls between agencies.' },
      { t: 'Patient-safe from day one', d: 'Our forms ask for name, contact and interest only. Never health details.' },
      { t: 'Measured on consults', d: 'We report booked consults, not likes or impressions.' },
      { t: 'Your competitors, watched', d: 'A fresh look every month at the ads running near you, and what is working for them.' },
    ],

    reportEyebrow: 'Free for Miami practices',
    reportH2a: 'Your competitor',
    reportH2b: 'ad report.',
    reportSub: 'Tell us your practice and we build a report for your area, then walk you through it on a short call.',
    reportItems: [
      'What your closest competitors are running right now',
      'What they are offering, and at what price',
      'Which of their ads have run the longest (the ones that work)',
      'The gap nobody in your area is filling',
    ],
    reportNote: 'No cost and no obligation. Pick a time and we will have it ready.',

    pilotEyebrow: 'One spot in Miami',
    pilotH2a: 'The 90-day',
    pilotH2b: 'pilot.',
    pilotBody: "We're choosing one Miami med spa or dental practice to run the full system for 90 days: content, a lead magnet, instant follow-up and ads. We report on one thing: booked consults.",
    pilotAsk: 'In exchange, we ask for honest feedback and permission to share the results as a case study.',
    pilotCta: 'Apply for the pilot',

    teamEyebrow: 'The team',
    teamH2a: 'Real people.',
    teamH2b: 'Real shoots.',
    roles: { ricky: 'Founder & CEO', mari: 'Creative Director', nati: 'Project Manager', vale: 'Content Creator', leo: 'Content Creator', adri: 'Marketing Specialist' },

    reviewsEyebrow: 'What our clients say',

    faqEyebrow: 'Questions',
    faqH2a: 'Before you',
    faqH2b: 'book',
    faq: [
      { q: 'Do you work with dental practices too?', a: 'Yes. We work with med spas, dental practices, and aesthetic and plastic surgery clinics in Miami-Dade and Broward.' },
      { q: 'Do you guarantee results?', a: "We don't sell guarantees. We set a target together, use the first month as a baseline, and report booked consults every month so you can see exactly what is working." },
      { q: 'Is ad spend included?', a: 'Ad spend is paid directly to Meta, separate from our fee, so you always see and control it. We recommend a budget on the call.' },
      { q: 'Most of my patients speak Spanish. Is that a problem?', a: 'Not at all. Every ad, message and follow-up exists in both languages as separate versions, never a clumsy mix. Each patient gets the one they chose.' },
      { q: 'What about patient privacy?', a: 'Our forms and follow-ups only ask for name, contact details and what the patient is interested in. We never collect health details, and we review your practice\'s privacy requirements before anything goes live.' },
      { q: 'What happens on the call?', a: 'We walk you through your competitor report, look at how your practice answers new patients today, and tell you honestly whether we are a fit.' },
    ],

    finalH2a: 'Your next patient is messaging someone',
    finalH2b: 'tonight.',
    finalSub: 'Make sure your practice is the one that answers.',

    modalTitle: 'Book a time',
    close: 'Close',
    privacy: 'Privacy Policy',
    rights: 'All rights reserved.',
    langLabel: 'Español',
  },
  es: {
    navCta: 'Agenda una llamada',
    eyebrow: 'Para med spas y clínicas dentales en Miami',
    h1a: 'Deja de pagar por leads.',
    h1b: 'Empieza a llenar tu agenda.',
    heroAlt: 'Paciente sonriendo durante un tratamiento facial en un med spa',
    stepAlts: ['Doctora grabando un video para su clínica', 'Doctor conversando con un paciente nuevo', 'Recepción contestando la llamada de un paciente', 'Paciente dental feliz con su nueva sonrisa'],
    finalAlt: 'Mujer con su teléfono en casa por la noche',
    sub: 'Manejamos tu contenido, regalos para pacientes, respuesta inmediata y anuncios en Meta como un solo sistema, y te reportamos un solo número: consultas agendadas.',
    ctaReport: 'Quiero mi reporte gratis de la competencia',
    ctaCall: 'Agenda una llamada',
    ctaShort: 'Quiero mi reporte gratis',
    trust: ['Inglés y español', 'Grabaciones en persona', 'Formularios que cuidan al paciente'],

    probEyebrow: 'El problema real',
    probH2a: 'La mayoría de las prácticas no tiene un problema de leads.',
    probH2b: 'Tiene un problema de seguimiento.',
    problems: [
      { t: 'El mismo anuncio que todos', d: 'Mira los anuncios de Miami activos hoy: el mismo descuento, la misma foto de banco de imágenes, el mismo "cupos limitados". La paciente no ve la diferencia, así que escoge el más barato.' },
      { t: 'El mensaje de las 8 PM', d: 'Los pacientes escriben cuando están listos, muchas veces de noche y a tres prácticas a la vez. El que contesta primero casi siempre se queda con la cita.' },
      { t: 'Leads, no pacientes', d: 'Un reporte lleno de clics y formularios no paga la renta. Las consultas en la agenda, sí.' },
    ],

    foundEyebrow: 'Lo que encontramos en Miami',
    foundH2a: 'Todos los anuncios de Facebook e Instagram',
    foundH2b: 'son públicos.',
    foundSub: 'Así que los revisamos. Miramos los anuncios de med spas y clínicas dentales que están activos ahora en Miami. Esto es lo que más llamó la atención.',
    findings: [
      'La mayoría abre con un descuento. El mismo precio, la misma foto.',
      'Un med spa de Miami lleva más de 9 meses corriendo el mismo anuncio. Los anuncios que no llenan la agenda se apagan mucho antes.',
      'Los anuncios que duran suelen responder una duda real del paciente, como "¿duele?" o "¿funciona?".',
      'Casi nadie le da al paciente algo útil antes del descuento. Ahí está la oportunidad.',
    ],

    howEyebrow: 'El sistema',
    howH2a: 'Cuatro partes.',
    howH2b: 'Un solo equipo.',
    steps: [
      { t: 'Contenido que genera confianza', d: 'Vamos a tu práctica y grabamos contenido real contigo y tu equipo. Nada de fotos de banco. El paciente ve a quién va a conocer antes de agendar.' },
      { t: 'Una razón para escribirte', d: 'Un regalo que tus pacientes de verdad quieren: un quiz de 60 segundos para saber qué tratamiento le conviene, un menú de precios honesto o una lista VIP de promociones. Primero valor, después descuento.' },
      { t: 'Respuesta en menos de un minuto', d: 'Cada DM, formulario y llamada perdida recibe respuesta en menos de un minuto, en inglés o en español, de día o de noche, con un enlace directo a tu agenda.' },
      { t: 'Anuncios que traen a los pacientes correctos', d: 'Anuncios en Meta basados en lo que ya funciona en tu zona, probados y ajustados cada semana.' },
    ],
    monthly: 'Cada mes recibes un reporte: consultas agendadas, de dónde vinieron y qué está corriendo tu competencia ahora.',

    whyEyebrow: 'Hecho para prácticas médicas',
    whyH2a: 'Lo que nos hace',
    whyH2b: 'distintos',
    why: [
      { t: 'Bilingüe desde el inicio', d: 'Cada mensaje está escrito en inglés y en español, como versiones separadas. Cada paciente recibe el que escogió.' },
      { t: 'Grabaciones reales en Miami', d: 'Nuestro equipo graba en tu práctica. Tus pacientes ven tu espacio, tu equipo y tus resultados.' },
      { t: 'Un equipo, no cuatro proveedores', d: 'Contenido, anuncios, seguimiento y reportes bajo un mismo techo, para que nada se pierda entre agencias.' },
      { t: 'Cuidamos al paciente desde el día uno', d: 'Nuestros formularios solo piden nombre, contacto e interés. Nunca datos de salud.' },
      { t: 'Medimos consultas', d: 'Reportamos consultas agendadas, no likes ni impresiones.' },
      { t: 'Vigilamos a tu competencia', d: 'Cada mes revisamos los anuncios que corren cerca de ti y qué les está funcionando.' },
    ],

    reportEyebrow: 'Gratis para prácticas en Miami',
    reportH2a: 'Tu reporte de anuncios',
    reportH2b: 'de la competencia.',
    reportSub: 'Dinos cuál es tu práctica, armamos un reporte de tu zona y te lo explicamos en una llamada corta.',
    reportItems: [
      'Qué está corriendo ahora tu competencia más cercana',
      'Qué está ofreciendo y a qué precio',
      'Cuáles de sus anuncios llevan más tiempo activos (los que funcionan)',
      'El espacio que nadie en tu zona está aprovechando',
    ],
    reportNote: 'Sin costo y sin compromiso. Escoge un horario y lo tendremos listo.',

    pilotEyebrow: 'Un solo cupo en Miami',
    pilotH2a: 'El piloto de',
    pilotH2b: '90 días.',
    pilotBody: 'Vamos a escoger una sola práctica de Miami, med spa o dental, para correr el sistema completo durante 90 días: contenido, un regalo para pacientes, respuesta inmediata y anuncios. Reportamos una sola cosa: consultas agendadas.',
    pilotAsk: 'A cambio, te pedimos tu opinión honesta y permiso para compartir los resultados como caso de éxito.',
    pilotCta: 'Aplica al piloto',

    teamEyebrow: 'El equipo',
    teamH2a: 'Personas reales.',
    teamH2b: 'Grabaciones reales.',
    roles: { ricky: 'Fundador y CEO', mari: 'Directora Creativa', nati: 'Gerente de Proyectos', vale: 'Creadora de Contenido', leo: 'Creador de Contenido', adri: 'Especialista en Marketing' },

    reviewsEyebrow: 'Lo que dicen nuestros clientes',

    faqEyebrow: 'Preguntas',
    faqH2a: 'Antes de',
    faqH2b: 'agendar',
    faq: [
      { q: '¿También trabajan con clínicas dentales?', a: 'Sí. Trabajamos con med spas, clínicas dentales y clínicas de estética y cirugía plástica en Miami-Dade y Broward.' },
      { q: '¿Garantizan resultados?', a: 'No vendemos garantías. Fijamos una meta juntos, usamos el primer mes como punto de partida y te reportamos las consultas agendadas cada mes para que veas exactamente qué funciona.' },
      { q: '¿El presupuesto de anuncios está incluido?', a: 'El presupuesto de anuncios se le paga directo a Meta, aparte de nuestro servicio, así que siempre lo ves y lo controlas tú. En la llamada te recomendamos cuánto invertir.' },
      { q: 'La mayoría de mis pacientes habla español. ¿Es un problema?', a: 'Para nada. Cada anuncio, mensaje y seguimiento existe en los dos idiomas como versiones separadas, nunca mezclados. Cada paciente recibe el que escogió.' },
      { q: '¿Y la privacidad de los pacientes?', a: 'Nuestros formularios y seguimientos solo piden nombre, datos de contacto y el tratamiento que le interesa. Nunca pedimos datos de salud, y revisamos los requisitos de privacidad de tu práctica antes de lanzar cualquier cosa.' },
      { q: '¿Qué pasa en la llamada?', a: 'Te explicamos tu reporte de la competencia, vemos cómo responde tu práctica hoy a los pacientes nuevos y te decimos con honestidad si somos un buen equipo.' },
    ],

    finalH2a: 'Tu próximo paciente le está escribiendo a alguien',
    finalH2b: 'esta noche.',
    finalSub: 'Asegúrate de que sea tu práctica la que contesta.',

    modalTitle: 'Escoge un horario',
    close: 'Cerrar',
    privacy: 'Política de Privacidad',
    rights: 'Todos los derechos reservados.',
    langLabel: 'English',
  },
} as const;

const TEAM = [
  { key: 'ricky', name: 'Ricky', img: '/team/ricky.png' },
  { key: 'mari', name: 'Mari', img: '/team/mari.png' },
  { key: 'nati', name: 'Nati', img: '/team/nati.png' },
  { key: 'vale', name: 'Vale', img: '/team/vale.png' },
  { key: 'leo', name: 'Leo', img: '/team/leo.png' },
  { key: 'adri', name: 'Adri', img: '/team/adri.png' },
] as const;

const STEP_ICONS = [Camera, Gift, MessageCircle, Megaphone];
const STEP_IMAGES = ['step-filming', 'step-consult', 'step-frontdesk', 'step-dentist'];
const WHY_ICONS = [Languages, Camera, Users, ShieldCheck, CalendarCheck, Eye];

function initialLang(): Lang {
  try {
    const p = new URLSearchParams(window.location.search).get('lang');
    if (p === 'es' || p === 'en') return p;
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}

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
const BookingModal: React.FC<{ open: boolean; onClose: () => void; title: string; closeLabel: string }> = ({ open, onClose, title, closeLabel }) => {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden" style={{ height: '92vh', maxHeight: 860 }} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} aria-label={closeLabel} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        <iframe src={getGHLFormSrc(BOOKING_URL)} style={{ width: '100%', height: '100%', border: 'none' }} title={title} />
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

// ── Page ──────────────────────────────────────────────────────────────────────
function MedicalPage() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [booking, setBooking] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = COPY[lang];

  useEffect(() => { captureAdAttribution(); }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
  }, [lang]);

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
    <div className="relative min-h-screen text-[#0a0a0a] antialiased" style={{ fontFamily: "'Geist', ui-sans-serif, system-ui, sans-serif" }}>
      <CursorFix />
      <AbstractBackground />

      <div className="relative z-10">
        {/* ── Nav ── */}
        <nav className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? 'mv-glass border-b border-white/40' : ''}`}>
          <div className="max-w-6xl mx-auto px-5 flex items-center justify-between gap-3" style={{ height: 72 }}>
            <a href="/" aria-label="Marketingverse">
              <img src={MV_LOGO} alt="Marketingverse" className="h-9 w-auto" onError={e => { (e.currentTarget as HTMLImageElement).src = MV_LOGO_FALLBACK; }} />
            </a>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
                className="text-sm font-semibold px-4 py-2.5 rounded-full border border-neutral-200 bg-white/70 hover:bg-white transition-colors"
              >
                {t.langLabel}
              </button>
              <button onClick={open} className="hidden sm:inline-flex items-center gap-2 bg-black text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-neutral-800 transition-colors">
                {t.navCta}
              </button>
            </div>
          </div>
        </nav>

        {/* ── Hero ── */}
        <header className="pt-36 md:pt-44 pb-12 md:pb-16 px-5">
          <div className="max-w-4xl mx-auto text-center">
            <RevealOnScroll>
              <span className="inline-flex items-center gap-2 mv-glass rounded-full px-4 py-1.5 text-xs font-semibold text-neutral-600 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                {t.eyebrow}
              </span>
              <h1 className="text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl font-bold tracking-tight mb-6">
                {t.h1a}<br />
                <span className="font-serif font-normal italic text-indigo-600">{t.h1b}</span>
              </h1>
              <p className="text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto leading-relaxed mb-10">{t.sub}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
                <PrimaryBtn label={t.ctaReport} big />
                <button onClick={open} className="px-7 py-4 rounded-full font-semibold text-base mv-glass hover:bg-white transition-colors">
                  {t.ctaCall}
                </button>
              </div>
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-500">
                {t.trust.map(x => (
                  <li key={x} className="flex items-center gap-2"><Check size={15} className="text-indigo-500" />{x}</li>
                ))}
              </ul>
            </RevealOnScroll>
          </div>
          <RevealOnScroll>
            <div className="max-w-6xl mx-auto mt-12 md:mt-16 mv-glass rounded-[2rem] md:rounded-[2.5rem] p-2 md:p-3">
              <picture>
                <source media="(min-width: 768px)" srcSet="/medical/hero-wide-1400.webp 1400w, /medical/hero-wide-2400.webp 2400w" sizes="(min-width: 1200px) 1130px, 95vw" />
                <img
                  src="/medical/hero-tall-800.webp"
                  srcSet="/medical/hero-tall-800.webp 800w, /medical/hero-tall-1200.webp 1200w"
                  sizes="95vw"
                  alt={t.heroAlt}
                  width={1200}
                  height={900}
                  {...{ fetchpriority: "high" }}
                  className="w-full aspect-[4/3] md:aspect-[16/7] object-cover rounded-[1.6rem] md:rounded-[2rem]"
                />
              </picture>
            </div>
          </RevealOnScroll>
        </header>

        {/* ── Problem ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{t.probEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center max-w-3xl mx-auto leading-[1.1] mb-14">
                {t.probH2a} <span className="font-serif font-normal italic">{t.probH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="grid md:grid-cols-3 gap-5">
              {t.problems.map((p, i) => (
                <RevealOnScroll key={p.t} delay={i * 80}>
                  <div className="mv-glass mv-lift rounded-3xl p-8 h-full">
                    <span className="block font-serif italic text-5xl text-indigo-500/70 leading-none mb-6">0{i + 1}</span>
                    <h3 className="text-xl font-bold mb-3">{p.t}</h3>
                    <p className="text-neutral-500 leading-relaxed">{p.d}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ── What we found ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
            <RevealOnScroll>
              <Eyebrow center={false}>{t.foundEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-6">
                {t.foundH2a} <span className="font-serif font-normal italic text-violet-600">{t.foundH2b}</span>
              </h2>
              <p className="text-lg text-neutral-500 leading-relaxed">{t.foundSub}</p>
            </RevealOnScroll>
            <div className="space-y-4">
              {t.findings.map((f, i) => (
                <RevealOnScroll key={f} delay={i * 70}>
                  <div className="mv-glass rounded-2xl px-6 py-5 flex gap-4 items-start">
                    <span className="shrink-0 mt-0.5 w-7 h-7 rounded-full bg-black text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
                    <p className="text-neutral-700 leading-relaxed">{f}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{t.howEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-14">
                {t.howH2a} <span className="font-serif font-normal italic text-indigo-600">{t.howH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.steps.map((s, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <RevealOnScroll key={s.t} delay={i * 80}>
                    <div className="mv-glass mv-lift rounded-3xl p-3 pb-7 h-full flex flex-col">
                      <img
                        src={`/medical/${STEP_IMAGES[i]}-600.webp`}
                        srcSet={`/medical/${STEP_IMAGES[i]}-600.webp 600w, /medical/${STEP_IMAGES[i]}-1000.webp 1000w`}
                        sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
                        alt={t.stepAlts[i]}
                        width={1000}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[4/3] object-cover rounded-[1.25rem] mb-6"
                      />
                      <div className="px-4 flex items-center justify-between mb-5">
                        <span className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Icon size={22} /></span>
                        <span className="text-xs font-bold text-neutral-300 tracking-widest">0{i + 1}</span>
                      </div>
                      <h3 className="px-4 text-lg font-bold mb-3 leading-snug">{s.t}</h3>
                      <p className="px-4 text-neutral-500 text-[15px] leading-relaxed">{s.d}</p>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
            <RevealOnScroll>
              <p className="mt-8 mx-auto max-w-3xl text-center text-neutral-600 mv-glass rounded-2xl px-6 py-4">{t.monthly}</p>
            </RevealOnScroll>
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
                  <Eyebrow light center={false}>{t.reportEyebrow}</Eyebrow>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
                    {t.reportH2a} <span className="font-serif font-normal italic text-indigo-300">{t.reportH2b}</span>
                  </h2>
                  <p className="text-neutral-400 text-lg leading-relaxed mb-8">{t.reportSub}</p>
                  <button onClick={open} className="inline-flex items-center gap-2 bg-white text-black font-semibold rounded-full px-7 py-4 hover:-translate-y-0.5 transition-transform">
                    {t.ctaReport} <ArrowRight size={17} />
                  </button>
                  <p className="text-neutral-500 text-sm mt-4">{t.reportNote}</p>
                </div>
                <ul className="space-y-3">
                  {t.reportItems.map(item => (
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

        {/* ── Why us ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{t.whyEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-14">
                {t.whyH2a} <span className="font-serif font-normal italic text-violet-600">{t.whyH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {t.why.map((w, i) => {
                const Icon = WHY_ICONS[i];
                return (
                  <RevealOnScroll key={w.t} delay={(i % 3) * 80}>
                    <div className="mv-glass rounded-3xl p-7 h-full flex gap-5">
                      <span className="shrink-0 w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center"><Icon size={19} /></span>
                      <div>
                        <h3 className="font-bold mb-1.5">{w.t}</h3>
                        <p className="text-neutral-500 text-[15px] leading-relaxed">{w.d}</p>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Pilot ── */}
        <section className="py-12 md:py-20 px-5">
          <RevealOnScroll>
            <div className="max-w-4xl mx-auto mv-glass rounded-[2.5rem] px-7 py-14 md:px-16 md:py-16 text-center relative overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-indigo-400/20 blur-3xl pointer-events-none" />
              <div className="relative">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] bg-black text-white rounded-full px-4 py-1.5 mb-6">{t.pilotEyebrow}</span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                  {t.pilotH2a} <span className="font-serif font-normal italic text-indigo-600">{t.pilotH2b}</span>
                </h2>
                <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto mb-4">{t.pilotBody}</p>
                <p className="text-neutral-500 leading-relaxed max-w-2xl mx-auto mb-9">{t.pilotAsk}</p>
                <PrimaryBtn label={t.pilotCta} big />
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ── Team ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{t.teamEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-12">
                {t.teamH2a} <span className="font-serif font-normal italic text-indigo-600">{t.teamH2b}</span>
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
                      <p className="text-neutral-400 text-xs mt-0.5 leading-snug">{t.roles[m.key]}</p>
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
              <Eyebrow>{t.reviewsEyebrow}</Eyebrow>
              <ReviewsWidget />
            </RevealOnScroll>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-20 md:py-28 px-5">
          <div className="max-w-3xl mx-auto">
            <RevealOnScroll>
              <Eyebrow>{t.faqEyebrow}</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-12">
                {t.faqH2a} <span className="font-serif font-normal italic text-violet-600">{t.faqH2b}</span>
              </h2>
            </RevealOnScroll>
            <div className="space-y-3">
              {t.faq.map(f => <FaqItem key={`${lang}-${f.q}`} q={f.q} a={f.a} />)}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="py-20 md:py-28 px-5">
          <RevealOnScroll>
            <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
              <div className="mv-glass rounded-[2rem] p-2 md:p-3 max-w-xl w-full mx-auto">
                <picture>
                  <source media="(min-width: 1024px)" srcSet="/medical/phone-tall-700.webp 700w, /medical/phone-tall-1100.webp 1100w" sizes="460px" />
                  <img
                    src="/medical/phone-wide-800.webp"
                    srcSet="/medical/phone-wide-800.webp 800w, /medical/phone-wide-1200.webp 1200w"
                    sizes="(min-width: 640px) 560px, 92vw"
                    alt={t.finalAlt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] lg:aspect-[4/5] object-cover rounded-[1.6rem]"
                  />
                </picture>
              </div>
              <div className="text-center lg:text-left">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-5">
                  {t.finalH2a} <span className="font-serif font-normal italic text-indigo-600">{t.finalH2b}</span>
                </h2>
                <p className="text-lg text-neutral-500 mb-10">{t.finalSub}</p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                  <PrimaryBtn label={t.ctaReport} big />
                  <button onClick={open} className="px-7 py-4 rounded-full font-semibold text-base mv-glass hover:bg-white transition-colors">{t.ctaCall}</button>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-neutral-200/70 pt-10 pb-28 sm:pb-10 px-5">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
            <a href="/"><img src={MV_LOGO} alt="Marketingverse" className="h-7 w-auto opacity-70" onError={e => { (e.currentTarget as HTMLImageElement).src = MV_LOGO_FALLBACK; }} /></a>
            <div className="flex items-center gap-5">
              <a href="/privacy-policy" className="hover:text-neutral-700 transition-colors">{t.privacy}</a>
              <span>© {new Date().getFullYear()} Marketingverse. {t.rights}</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile sticky CTA */}
      <div className="sm:hidden fixed bottom-4 inset-x-4 z-30">
        <button onClick={open} className="w-full bg-black text-white font-semibold rounded-full py-4 shadow-[0_14px_36px_-10px_rgba(0,0,0,.6)] flex items-center justify-center gap-2">
          {t.ctaShort} <ArrowRight size={17} />
        </button>
      </div>

      <BookingModal open={booking} onClose={close} title={t.modalTitle} closeLabel={t.close} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MedicalPage />
  </React.StrictMode>
);
