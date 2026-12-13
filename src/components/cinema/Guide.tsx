import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Clock } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { formats, goals, labelOf, recommend, subjects, type Answers, type Match } from '@/data/guide';
import { useBrief } from './brief';
import { ClipCard, EASE_OUT, useBooking } from './primitives';

const steps = [
  { key: 'format', title: 'What are you', italic: 'making?', options: formats },
  { key: 'subject', title: 'What’s it', italic: 'about?', options: subjects },
  { key: 'goal', title: 'What should it', italic: 'do for you?', options: goals },
] as const;

const enter = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: EASE_OUT } };
const headingClass = 'font-display text-bone text-5xl sm:text-7xl lg:text-8xl leading-[0.92] outline-none';

export default function Guide() {
  const { brief, update } = useBrief();
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = useRef(0);
  const lenis = useLenis();

  // The tapped button unmounts, so hand focus (and the viewport) to the new heading.
  useEffect(() => {
    if (shown.current === step) return;
    shown.current = step;
    heading.current?.focus({ preventScroll: true });
    lenis?.scrollTo('#guide', { duration: 0.8 });
  }, [step, lenis]);

  const answer = (p: Answers) => {
    update(p);
    setStep(step + 1);
  };

  const s = steps[step];

  return (
    <section id="guide" className="bg-[#0f0d0b] py-20 sm:py-28 border-t border-bone/10 min-h-[100svh]">
      <div className="wrap">
        {/* Answers so far. Tap one to change it. */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 min-h-[2.5rem] mb-8">
          {step === 0 && <p className="text-bone/65">Three quick questions, then the work closest to your project.</p>}
          {steps.slice(0, step).map((q, i) => (
            <button
              key={q.key}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Change answer: ${q.title} ${q.italic}`}
              className="rounded-full border border-bone/25 px-4 py-2 text-sm text-bone/85 hover:border-bone transition-colors"
            >
              {labelOf(q.options, brief[q.key]) ?? 'Skipped'} <span className="text-ash ml-1">Edit</span>
            </button>
          ))}
        </div>

        {s ? (
          <motion.div key={s.key} {...enter}>
            <h2 ref={heading} tabIndex={-1} className={headingClass}>
              {s.title} <span className="italic text-bone/55">{s.italic}</span>
            </h2>
            <ul className="mt-10 sm:mt-14 border-t border-bone/15">
              {s.options.map((o) => (
                <li key={o.id} className="border-b border-bone/15">
                  <button
                    type="button"
                    data-cursor=""
                    onClick={() => answer({ [s.key]: o.id })}
                    className="group w-full flex items-center justify-between gap-6 py-4 sm:py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  >
                    <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-6 min-w-0">
                      <span className={`font-display text-3xl sm:text-4xl leading-tight transition-colors group-hover:text-ember ${brief[s.key] === o.id ? 'text-ember' : 'text-bone'}`}>
                        {o.label}
                      </span>
                      <span className="text-ash text-[15px]">{o.hint}</span>
                    </span>
                    <ArrowRight size={20} className="shrink-0 text-ash group-hover:text-ember group-hover:translate-x-1 transition-all" />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => answer({ [s.key]: undefined })}
              className="mt-6 py-2 text-bone/65 hover:text-bone underline underline-offset-4 decoration-bone/30"
            >
              Skip this question
            </button>
          </motion.div>
        ) : (
          <Results heading={heading} answers={brief} />
        )}
      </div>
    </section>
  );
}

function Support({ m }: { m: Match }) {
  return (
    <div className={m.clip.aspect === 'horizontal' ? 'w-full sm:w-[calc(50%-10px)]' : 'w-[calc(50%-10px)] sm:w-[210px]'}>
      <ClipCard clip={m.clip} index={m.clip.kind} />
      <p className="mt-2 text-bone/65 text-sm leading-relaxed">{m.why}</p>
    </div>
  );
}

function Results({ heading, answers }: { heading: React.RefObject<HTMLHeadingElement>; answers: Answers }) {
  const book = useBooking();
  const { matches, plan, proof, subjectMatched } = recommend(answers);
  const [lead, ...rest] = matches;
  const wide = lead.clip.aspect === 'horizontal';

  // Sits beside a vertical lead, or beside the supporting clips when the lead is wide.
  const quote = (
    <figure className={wide ? 'lg:col-span-5' : 'lg:col-span-4'}>
      {proof.value && (
        <p className="text-bone">
          <span className="block font-display text-7xl sm:text-8xl leading-none">{proof.value}</span>
          <span className="block mt-2 text-bone/65">{proof.label}</span>
        </p>
      )}
      <blockquote className={`font-display text-bone/90 text-2xl sm:text-3xl leading-snug ${proof.value ? 'mt-7' : ''}`}>{proof.text}</blockquote>
      <figcaption className="mt-4 text-ash text-sm">{proof.by}</figcaption>
    </figure>
  );

  return (
    <motion.div {...enter}>
      <h2 ref={heading} tabIndex={-1} className={headingClass}>
        Start <span className="italic text-bone/55">with this.</span>
      </h2>
      {!subjectMatched && (
        <p className="mt-5 text-bone/65 max-w-xl">Nothing on the site covers that exact subject yet, so these are the closest by format and style.</p>
      )}

      <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className={wide ? 'lg:col-span-7' : 'lg:col-span-4 w-full max-w-[360px]'}>
          <ClipCard key={lead.clip.id} clip={lead.clip} index={lead.clip.kind} />
        </div>

        <div className={wide ? 'lg:col-span-5' : 'lg:col-span-4'}>
          <p className="font-display text-bone text-3xl sm:text-4xl leading-[1.12] max-w-2xl">{lead.why}</p>

          <div className="mt-9 pt-7 border-t border-bone/15">
            <h3 className="text-bone text-lg font-medium">{plan.name}</h3>
            <ul className="mt-4 grid gap-3 text-bone/85 text-[15px]">
              {plan.points.map((p) => (
                <li key={p} className="flex gap-3 items-start">
                  <Check size={15} className="mt-1 shrink-0 text-ember" /> {p}
                </li>
              ))}
              <li className="flex gap-3 items-start">
                <Clock size={15} className="mt-1 shrink-0 text-ember" /> {plan.time}
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => book('project')}
            data-cursor=""
            className="group mt-9 inline-flex items-center gap-4 rounded-full bg-ember text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors"
          >
            Discuss a project like this
            <span className="w-10 h-10 rounded-full bg-ink text-bone grid place-items-center group-hover:rotate-45 transition-transform duration-500">
              <ArrowUpRight size={17} />
            </span>
          </button>
        </div>

        {!wide && quote}
      </div>

      <div className="mt-16 sm:mt-20 pt-10 border-t border-bone/15 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
        <div className={wide ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <h3 className="font-display text-bone text-3xl sm:text-4xl mb-6">Then watch these</h3>
          <div className="flex flex-wrap gap-5 items-start">
            {rest.map((m) => (
              <Support key={m.clip.id} m={m} />
            ))}
          </div>
        </div>
        {wide && quote}
      </div>
    </motion.div>
  );
}
