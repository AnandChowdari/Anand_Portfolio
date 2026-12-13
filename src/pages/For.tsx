import { useEffect } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Results from '@/components/cinema/Results';
import Shell from '@/components/cinema/Shell';
import { useBrief } from '@/components/cinema/brief';
import { FAQ } from '@/components/cinema/Sales';
import { Contact, Process } from '@/components/cinema/Sections';
import { subjects } from '@/data/guide';
import { landings } from '@/data/landing';

/** One page per service, made to be sent to a prospect. See src/data/landing.ts. */
export default function For() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const { update } = useBrief();
  const page = landings.find((l) => l.slug === slug);
  const format = page?.format;
  const subject = subjects.find((s) => s.id === params.get('about') && s.id !== 'other')?.id;

  // The booking brief opens with these already chosen.
  useEffect(() => {
    if (format) update({ format, subject, goal: undefined });
  }, [format, subject, update]);

  if (!page) return <Navigate to="/work" replace />;

  return (
    <Shell title={page.metaTitle}>
      <section key={page.slug} className="wrap pt-32 sm:pt-40 pb-20 sm:pb-28">
        <h1 className="font-display text-bone text-6xl sm:text-8xl lg:text-9xl leading-[0.88]">
          {page.title} <span className="italic text-bone/55">{page.italic}</span>
        </h1>
        <p className="mt-7 text-bone/80 text-lg sm:text-xl leading-relaxed max-w-2xl">{page.intro}</p>
        <Results answers={{ format: page.format, subject }} />
        <Link
          to={`/work?type=${page.slug}`}
          data-cursor=""
          className="group mt-14 inline-flex items-center gap-3 py-2 text-bone hover:text-ember transition-colors"
        >
          See more like this <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </section>
      <Process />
      <FAQ />
      <Contact />
    </Shell>
  );
}
