import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { allWork, selectedWork } from '@/data/work';
import { ClipCard, FadeUp } from './primitives';

/** For visitors who scroll past the guide. Wide + vertical clips share one height on desktop. */
export default function SelectedWork() {
  return (
    <section id="work" className="bg-ink py-20 sm:py-28 border-t border-bone/10">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-14">
          <h2 className="font-display text-bone text-5xl sm:text-7xl leading-[0.92]">
            Selected <span className="italic text-bone/55">work.</span>
          </h2>
          <Link to="/work" data-cursor="" className="group inline-flex items-center gap-3 py-2 text-bone hover:text-ember transition-colors">
            See all {allWork.length} videos <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <FadeUp className="grid grid-cols-2 gap-x-4 gap-y-8 lg:flex lg:gap-5">
          {selectedWork.map((clip) => (
            <ClipCard
              key={clip.id}
              clip={clip}
              index={clip.kind}
              className={clip.aspect === 'horizontal' ? 'col-span-2 min-w-0 lg:flex-[16_1_0%]' : 'min-w-0 lg:flex-[5.0625_1_0%]'}
            />
          ))}
        </FadeUp>
      </div>
    </section>
  );
}
