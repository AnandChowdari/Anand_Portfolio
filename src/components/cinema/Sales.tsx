import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUpRight, Calendar, Check, Plus } from 'lucide-react';
import type { FormatId } from '@/data/guide';
import { allWork } from '@/data/work';
import { useBrief } from './brief';
import { ClipCard, EASE, FadeUp, Reveal, useBooking } from './primitives';

/* ───────── Section heading (shared) ───────── */
export function SectionHead({ title, italic, aside }: { title: string; italic: string; aside?: string }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-16">
      <div className="lg:col-span-7">
        <h2 className="font-display text-bone text-6xl sm:text-7xl lg:text-8xl leading-[0.9]">
          <Reveal>
            {title} <span className="italic text-bone/55">{italic}</span>
          </Reveal>
        </h2>
      </div>
      {aside && (
        <FadeUp delay={0.1} className="lg:col-span-5 text-bone/65 leading-relaxed max-w-xl lg:justify-self-end">
          {aside}
        </FadeUp>
      )}
    </div>
  );
}

/* ───────── Proof bar ───────── */
export function ProofBar() {
  const proof = [
    { k: '16M+', v: 'views · Hustle Lifestyle' },
    { k: '50+', v: 'paid enrollments · Horizon Aviation' },
    { k: '25+', v: 'founders & brands served' },
    { k: '5 yrs', v: 'editing for retention' },
  ];
  return (
    <section aria-label="Results at a glance" className="bg-ink border-b border-bone/10">
      <div className="wrap">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-bone/10 border-x border-bone/10">
          {proof.map((p, i) => (
            <FadeUp key={p.v} delay={i * 0.07} className="bg-ink px-5 py-8 sm:py-10">
              <p className="font-display text-bone text-4xl sm:text-5xl leading-none">{p.k}</p>
              <p className="hud !text-[9.5px] !tracking-[0.12em] text-ash mt-3">{p.v}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Offers (done-for-you editing) ───────── */
const offers: { format: FormatId; sample: string; name: string; for: string; points: string[]; cta: string }[] = [
  {
    format: 'ads',
    sample: 'av-admissions',
    name: 'Ads & Product Demos',
    for: 'Founders running paid traffic',
    cta: 'Start an ad brief',
    points: ['Hook testing — 3 opening variants', 'Direct-response pacing & captions', 'Motion graphics that sell the offer', 'Cutdowns for every placement'],
  },
  {
    format: 'youtube',
    sample: 'hl-ceo',
    name: 'Long-form YouTube',
    for: 'Channels that need watch-time',
    cta: 'Start a YouTube brief',
    points: ['Story structure & retention edit', 'Data-viz, kinetic type, B-roll', 'Sound design & colour grade', 'Shorts cut from every episode'],
  },
  {
    format: 'reels',
    sample: 'tl-sellbird',
    name: 'Short-form Retainer',
    for: 'Brands posting every week',
    cta: 'Start a reels brief',
    points: ['Monthly reel volume, on schedule', 'Trend-aware hooks & formats', '3D / motion explainers on request', 'One editor who knows your brand'],
  },
];

export function Offers() {
  const book = useBooking();
  const { update } = useBrief();
  return (
    <section id="services" className="bg-ink py-20 sm:py-28 border-t border-bone/10">
      <div className="wrap">
        <SectionHead
          title="What I make"
          italic="for you."
          aside="Every project is quoted to scope. Share a short brief, and you'll get a clear price and timeline after the call."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 lg:gap-x-10 gap-y-16">
          {offers.map((o) => (
            <FadeUp key={o.name} className="flex flex-col">
              <ClipCard clip={allWork.find((c) => c.id === o.sample)!} index="Sample" ratio="aspect-[4/3]" />
              <h3 className="font-display text-bone text-4xl lg:text-5xl leading-[0.98] mt-6">{o.name}</h3>
              <p className="text-bone/60 mt-2">{o.for}</p>
              <ul className="mt-6 mb-8 space-y-3 text-[15px] text-bone/85">
                {o.points.map((p) => (
                  <li key={p} className="flex gap-3 items-start">
                    <Check size={15} className="mt-1 shrink-0 text-ember" /> {p}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                data-cursor=""
                onClick={() => {
                  update({ format: o.format });
                  book('project');
                }}
                className="group mt-auto self-start inline-flex items-center gap-4 rounded-full border border-bone/30 text-bone pl-6 pr-2 py-2 hover:bg-bone hover:text-ink transition-colors"
              >
                {o.cta}
                <span className="w-10 h-10 rounded-full bg-bone text-ink grid place-items-center group-hover:bg-ink group-hover:text-bone group-hover:rotate-45 transition-all duration-500">
                  <ArrowUpRight size={17} />
                </span>
              </button>
            </FadeUp>
          ))}
        </div>

        {/* Smaller first step for clients who aren't ready for a project */}
        <FadeUp className="mt-20 sm:mt-24 pt-10 border-t border-bone/15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-5">
            <h3 className="font-display text-bone text-4xl sm:text-5xl leading-[1]">Want advice first?</h3>
            <p className="mt-4 text-bone/65 leading-relaxed max-w-md">
              Book a content consultation, one to one, for founders, creators and marketing teams.
            </p>
            <button
              type="button"
              data-cursor=""
              onClick={() => book('consult')}
              className="mt-6 py-2 text-bone underline underline-offset-4 decoration-ember hover:text-ember transition-colors"
            >
              Book a consultation
            </button>
          </div>
          <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-bone/85 text-[15px] content-start">
            {consultPoints.map((p) => (
              <li key={p} className="flex gap-3 items-start">
                <Check size={15} className="mt-1 shrink-0 text-ember" /> {p}
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}

const consultPoints = [
  'Audit of your current videos and retention drop-offs',
  'Hook, format and pacing strategy for your niche',
  'A content plan you can shoot next week',
  'Recording and written action notes after the call',
];

/* ───────── FAQ ───────── */
const faqs = [
  { q: 'How fast is turnaround?', a: 'Ads and product demos in 48 hours, reels typically in 2–3 days, and long-form in about a week depending on length and motion design. Timelines are confirmed on the call.' },
  { q: 'How do revisions work?', a: 'Revision rounds are agreed up front. We lock the hook and structure first, so most projects land quickly.' },
  { q: 'Do you work with international clients?', a: 'Yes — fully remote, worldwide, across time zones.' },
  { q: 'What happens in a consultation?', a: 'A focused 1:1 video call. We audit your current content, and you leave with a plan, a recording and written notes.' },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-ink py-20 sm:py-28 border-t border-bone/10">
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-10">
        <h2 className="lg:col-span-4 font-display text-bone text-6xl sm:text-7xl leading-[0.9]">
          <Reveal>Before</Reveal>
          <Reveal delay={0.08} className="italic text-bone/55">you ask.</Reveal>
        </h2>
        <div className="lg:col-span-8 border-t border-bone/15">
          {faqs.map((f, i) => (
            <div key={f.q} className="border-b border-bone/15">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                data-cursor=""
                className="w-full flex items-center justify-between gap-6 py-6 text-left text-bone text-lg sm:text-2xl"
              >
                {f.q}
                <Plus size={20} className={`shrink-0 transition-transform duration-500 ${open === i ? 'rotate-45 text-ember' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="pb-7 text-bone/65 leading-relaxed max-w-2xl">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Sticky CTA ───────── */
export function StickyCTA() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  const book = useBooking();
  useMotionValueEvent(scrollY, 'change', (y) => {
    const contact = document.getElementById('contact');
    const nearEnd = contact ? y + window.innerHeight > contact.offsetTop + 120 : false;
    setShow(y > window.innerHeight * 2.2 && !nearEnd);
  });
  return (
    <AnimatePresence>
      {show && (
        <div className="fixed z-[85] bottom-4 sm:bottom-6 inset-x-0 flex justify-center sm:justify-end sm:px-6 pointer-events-none">
          <motion.button
            type="button"
            onClick={() => book('project')}
            data-cursor=""
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-bone text-ink pl-2 pr-6 py-2 shadow-[0_18px_50px_rgba(0,0,0,.55)] hover:bg-ember transition-colors whitespace-nowrap"
          >
            <span className="w-10 h-10 rounded-full bg-ink text-bone grid place-items-center">
              <Calendar size={16} />
            </span>
            <span className="text-left">
              <span className="block text-sm font-medium leading-tight">Book a free call</span>
              <span className="hud !text-[8.5px] !tracking-[0.12em] text-ink/60">Share your brief, pick a time</span>
            </span>
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}
