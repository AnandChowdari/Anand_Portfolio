import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { formats, goals, labelOf, subjects, type Answers } from '@/data/guide';
import { useBrief } from './brief';
import { EASE_OUT } from './primitives';
import Results from './Results';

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
          <motion.div key="results" {...enter}>
            <h2 ref={heading} tabIndex={-1} className={headingClass}>
              Start <span className="italic text-bone/55">with this.</span>
            </h2>
            <Results answers={brief} />
          </motion.div>
        )}
      </div>
    </section>
  );
}
