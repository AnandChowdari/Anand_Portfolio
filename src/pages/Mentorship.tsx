import { ArrowUpRight, Check } from 'lucide-react';
import Shell from '@/components/cinema/Shell';
import { useBooking } from '@/components/cinema/primitives';

const points = [
  'Live review of your edits and portfolio',
  'Pacing, sound design and motion workflows I use',
  'How to find, pitch and price your first clients',
  'A personal roadmap to your next level',
];

export default function Mentorship() {
  const book = useBooking();
  return (
    <Shell title="Editor mentorship | Anand Chowdari" cta={false}>
      <section className="wrap pt-32 sm:pt-40 pb-24 sm:pb-32">
        <h1 className="font-display text-bone text-6xl sm:text-8xl lg:text-9xl leading-[0.88]">
          Editor <span className="italic text-bone/55">mentorship.</span>
        </h1>
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-bone/80 text-xl sm:text-2xl leading-relaxed max-w-xl">
              For video editors who want to level up their craft and land better-paying clients. One to one, with your screen shared and your real projects open.
            </p>
            <button
              type="button"
              data-cursor=""
              onClick={() => book('mentor')}
              className="group mt-10 inline-flex items-center gap-4 rounded-full bg-ember text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors"
            >
              Book a mentorship session
              <span className="w-10 h-10 rounded-full bg-ink text-bone grid place-items-center group-hover:rotate-45 transition-transform duration-500">
                <ArrowUpRight size={17} />
              </span>
            </button>
          </div>
          <ul className="lg:col-span-6 border-t border-bone/15">
            {points.map((p) => (
              <li key={p} className="flex gap-4 items-start border-b border-bone/15 py-5 text-bone text-lg">
                <Check size={18} className="mt-1.5 shrink-0 text-ember" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
