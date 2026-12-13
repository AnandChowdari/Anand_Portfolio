import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Shell from '@/components/cinema/Shell';
import { ClipCard, useBooking } from '@/components/cinema/primitives';
import { allWork, type Clip, type Kind } from '@/data/work';

const groups: { kinds: Kind[]; slug: string; title: string; text: string }[] = [
  { kinds: ['Ad', 'Product demo'], slug: 'ads', title: 'Ads & product demos', text: 'Made to sell an offer or show how a product works.' },
  { kinds: ['YouTube'], slug: 'youtube', title: 'YouTube', text: 'Excerpts from long-form videos for a founder-led business channel.' },
  { kinds: ['Reel'], slug: 'reels', title: 'Reels', text: 'Short-form for founders, creators and events.' },
  { kinds: ['Explainer'], slug: 'explainers', title: 'Explainers', text: 'Hard ideas made simple with 3D and motion design.' },
  { kinds: ['Motion'], slug: 'motion', title: 'Motion loops', text: 'Short 3D pieces for product and brand videos.' },
];
const clipsOf = (kinds: Kind[]) => allWork.filter((c) => kinds.includes(c.kind));

function Grid({ clips }: { clips: Clip[] }) {
  const wide = clips[0].aspect === 'horizontal';
  return (
    <div className={`grid gap-x-4 sm:gap-x-5 gap-y-10 items-start ${wide ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'}`}>
      {clips.map((c) => (
        <ClipCard key={c.id} clip={c} />
      ))}
    </div>
  );
}

export default function Work() {
  // The filter lives in the URL, so /work?type=reels can be shared.
  const [params, setParams] = useSearchParams();
  const book = useBooking();
  const active = groups.find((g) => g.slug === params.get('type'));
  const filters = [{ slug: '', title: 'All', count: allWork.length }, ...groups.map((g) => ({ ...g, count: clipsOf(g.kinds).length }))];

  return (
    <Shell title="Work | Anand Chowdari">
      <section className="wrap pt-32 sm:pt-40 pb-20 sm:pb-28">
        <h1 className="font-display text-bone text-6xl sm:text-8xl leading-[0.9]">
          All <span className="italic text-bone/55">the work.</span>
        </h1>
        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {filters.map((f) => {
            const on = f.slug === (active?.slug ?? '');
            return (
              <button
                key={f.title}
                type="button"
                aria-pressed={on}
                onClick={() => setParams(f.slug ? { type: f.slug } : {}, { replace: true, preventScrollReset: true })}
                className={`rounded-full border px-5 py-2.5 text-[15px] transition-colors ${on ? 'bg-bone text-ink border-bone' : 'border-bone/25 text-bone/80 hover:border-bone/60'}`}
              >
                {f.title} <span className={on ? 'text-ink/60' : 'text-ash'}>{f.count}</span>
              </button>
            );
          })}
        </div>

        {groups
          .filter((g) => !active || g === active)
          .map((g) => (
            <section key={g.slug} aria-label={g.title} className="mt-16 sm:mt-20 pt-8 border-t border-bone/15">
              <div className="mb-8 sm:mb-10">
                <h2 className="font-display text-bone text-4xl sm:text-5xl leading-none">{g.title}</h2>
                <p className="mt-3 text-bone/60">{g.text}</p>
              </div>
              <Grid clips={clipsOf(g.kinds)} />
            </section>
          ))}

        <div className="mt-24 sm:mt-32 pt-12 border-t border-bone/15 flex flex-wrap items-center justify-between gap-8">
          <p className="font-display text-bone text-4xl sm:text-6xl leading-[1] max-w-2xl">Seen something close to what you need?</p>
          <button
            type="button"
            data-cursor=""
            onClick={() => book('project')}
            className="group inline-flex items-center gap-4 rounded-full bg-ember text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors"
          >
            Tell me about your project
            <span className="w-10 h-10 rounded-full bg-ink text-bone grid place-items-center group-hover:rotate-45 transition-transform duration-500">
              <ArrowUpRight size={17} />
            </span>
          </button>
        </div>
      </section>
    </Shell>
  );
}
