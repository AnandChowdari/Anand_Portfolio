import { ArrowUpRight, Check, Clock } from 'lucide-react';
import { recommend, type Answers, type Match } from '@/data/guide';
import { ClipCard, useBooking } from './primitives';

function Support({ m }: { m: Match }) {
  return (
    <div className={m.clip.aspect === 'horizontal' ? 'w-full sm:w-[calc(50%-10px)]' : 'w-[calc(50%-10px)] sm:w-[210px]'}>
      <ClipCard clip={m.clip} index={m.clip.kind} />
      <p className="mt-2 text-bone/65 text-sm leading-relaxed">{m.why}</p>
    </div>
  );
}

/** The recommended clips, what is included, and proof. Used by the guide and the /for pages. */
export default function Results({ answers }: { answers: Answers }) {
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
    <>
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
    </>
  );
}
