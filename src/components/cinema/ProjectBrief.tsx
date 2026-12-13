import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react';
import { formats, goals, type FormatId, type GoalId } from '@/data/guide';
import { useBrief } from './brief';

const timelines = ['As soon as possible', 'Within a month', 'Flexible'].map((t) => ({ id: t, label: t }));

const field =
  'w-full bg-transparent border-b border-bone/25 focus:border-ember outline-none py-3 text-bone text-base placeholder:text-ash transition-colors';

function Choices({
  legend,
  name,
  options,
  value,
  onChange,
  required = false,
}: {
  legend: string;
  name: string;
  options: readonly { id: string; label: string }[];
  value?: string;
  onChange: (id: string) => void;
  required?: boolean;
}) {
  return (
    <fieldset>
      <legend className="text-bone text-[15px] mb-3">
        {legend} {!required && <span className="text-ash">(optional)</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.id} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.id}
              required={required}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="peer absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <span className="block rounded-full border border-bone/25 px-4 py-2.5 text-sm text-bone/80 transition-colors peer-hover:border-bone/60 peer-checked:bg-bone peer-checked:text-ink peer-checked:border-bone peer-focus-visible:ring-2 peer-focus-visible:ring-ember">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Field({ label, optional, children }: { label: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-bone text-[15px]">
        {label} {optional && <span className="text-ash">(optional)</span>}
      </span>
      {children}
    </label>
  );
}

/** Two short steps shown before the calendar, so every call starts with context. */
export default function ProjectBrief({ onDone }: { onDone: () => void }) {
  const { brief, update } = useBrief();
  const [step, setStep] = useState<1 | 2>(1);
  const heading = useRef<HTMLHeadingElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else onDone();
  };

  return (
    <form onSubmit={submit} className="flex-1 min-h-0 flex flex-col">
      <div ref={scroller} data-lenis-prevent className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-10 py-8 sm:py-10">
        <div className="max-w-2xl mx-auto">
          <p className="text-ash text-sm">Step {step} of 2, then pick a time</p>
          <h2 ref={heading} tabIndex={-1} className="font-display text-bone text-4xl sm:text-5xl leading-[1] mt-3 outline-none">
            {step === 1 ? 'Tell me about the project' : 'Timing and contact'}
          </h2>

          {step === 1 ? (
            <div className="mt-8 space-y-9">
              <Choices legend="What are you making?" name="format" required options={formats} value={brief.format} onChange={(id) => update({ format: id as FormatId })} />
              <Choices legend="What should it do for you?" name="goal" options={goals} value={brief.goal} onChange={(id) => update({ goal: id as GoalId })} />
              <Field label="What do you need?">
                <textarea
                  required
                  rows={4}
                  maxLength={1500}
                  className={`${field} resize-none`}
                  placeholder="The offer or topic, who it’s for, how many videos, and whether footage is ready"
                  value={brief.details}
                  onChange={(e) => update({ details: e.target.value })}
                />
              </Field>
              <Field label="Link to your channel, brand or a reference video" optional>
                <input className={field} inputMode="url" maxLength={300} placeholder="youtube.com/…" value={brief.link} onChange={(e) => update({ link: e.target.value })} />
              </Field>
            </div>
          ) : (
            <div className="mt-8 space-y-9">
              <Choices legend="When do you need it?" name="timeline" options={timelines} value={brief.timeline} onChange={(timeline) => update({ timeline })} />
              <Field label="Budget range" optional>
                <input className={field} maxLength={100} placeholder="Any currency, per video or per month" value={brief.budget} onChange={(e) => update({ budget: e.target.value })} />
              </Field>
              <div className="grid sm:grid-cols-2 gap-9 sm:gap-6">
                <Field label="Your name or brand">
                  <input required autoComplete="name" maxLength={100} className={field} value={brief.name} onChange={(e) => update({ name: e.target.value })} />
                </Field>
                <Field label="Email">
                  <input required type="email" autoComplete="email" maxLength={200} className={field} value={brief.email} onChange={(e) => update({ email: e.target.value })} />
                </Field>
              </div>
              <p className="text-ash text-sm leading-relaxed">
                When you continue, this brief is emailed to me and filled into your booking, so the call can start with ideas.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="shrink-0 border-t border-bone/10 px-5 sm:px-10 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          {step === 2 ? (
            <button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-2 text-bone/75 hover:text-bone py-2">
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <span />
          )}
          <button type="submit" className="inline-flex items-center gap-3 rounded-full bg-ember text-ink px-6 py-3 font-medium hover:bg-bone transition-colors">
            {step === 1 ? 'Continue' : 'Send and pick a time'}
            {step === 1 ? <ArrowRight size={16} /> : <Calendar size={16} />}
          </button>
        </div>
      </div>
    </form>
  );
}
