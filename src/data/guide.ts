import { allWork, caseStudies, voices, type Clip } from './work';

/**
 * Drives the "What are you making?" guide and the pre-booking brief.
 * Lists are hand-ordered, best first. Reorder or add ids to change what clients see.
 */

export const formats = [
  { id: 'ads', label: 'An ad or product demo', hint: 'Paid traffic, launches, apps and tools' },
  { id: 'youtube', label: 'YouTube videos', hint: 'Long-form, documentaries, series' },
  { id: 'reels', label: 'Reels & shorts', hint: 'Weekly short-form for a brand or founder' },
  { id: 'motion', label: 'An explainer', hint: '3D, motion design, product or concept' },
  { id: 'unsure', label: 'Not sure yet', hint: 'Show me your strongest work' },
] as const;

export const subjects = [
  { id: 'founder', label: 'A founder or business', hint: 'Personal brand, coaching, company' },
  { id: 'education', label: 'Education', hint: 'Academy, course, training' },
  { id: 'tech', label: 'Tech or science', hint: 'AI, SaaS, physics, hardware' },
  { id: 'other', label: 'Something else', hint: 'Tell me in the brief' },
] as const;

export const goals = [
  { id: 'leads', label: 'Bring in leads or sales', hint: 'Enquiries, sign-ups, bookings' },
  { id: 'views', label: 'Grow views and audience', hint: 'Reach, watch-time, followers' },
  { id: 'explain', label: 'Explain something complex', hint: 'Make a hard idea easy to get' },
] as const;

export type FormatId = (typeof formats)[number]['id'];
export type SubjectId = (typeof subjects)[number]['id'];
export type GoalId = (typeof goals)[number]['id'];
export type Answers = { format?: FormatId; subject?: SubjectId; goal?: GoalId };

type Pick = { subjects: SubjectId[]; why: string };

/** Only clips with an entry here can be recommended. */
const picks: Record<string, Pick> = {
  'tl-explee': { subjects: ['tech'], why: 'A software product shown in three clear steps: it learns the offer, finds buyers and reaches out.' },
  'tl-sellbird': { subjects: ['tech'], why: 'A technical setup made easy to follow, with the interface rebuilt and animated on screen.' },
  'tl-sound': { subjects: ['tech'], why: 'An animated editing timeline shows the problem and the fix, so the idea lands without jargon.' },
  'tl-prompt': { subjects: ['tech'], why: 'A website walkthrough that keeps the presenter on screen while the product does the talking.' },
  'av-admissions': { subjects: ['education'], why: 'One offer, one call to action. Syllabus and flight footage carry the viewer straight to admissions.' },
  'av-beast': { subjects: [], why: 'The hook comes first and the reveal is held back, the same opening a good ad needs.' },
  'av-airshow': { subjects: [], why: 'An event turned into a fast recap, with glitch transitions holding the pace for over a minute.' },
  'av-vlog': { subjects: ['founder', 'education'], why: 'Everyday footage shaped into a story, with captions synced to every word.' },
  'av-mistake': { subjects: ['education'], why: 'A single lesson taught in ten seconds, with a 3D prop doing the explaining.' },
  'av-fuel': { subjects: ['education'], why: 'A presenter and green-screen visuals work together to teach one technical idea.' },
  'sx-quantum': { subjects: ['tech', 'education'], why: 'Qubits and state vectors are hard to picture. 3D makes them visible in about a minute.' },
  'sx-mirror': { subjects: ['tech', 'education'], why: 'A simple question opens it, then a 3D breakdown of light, eye and brain answers it.' },
  'sx-color': { subjects: ['tech', 'education'], why: 'A 3D eye and brain show the process while the narration explains it.' },
  'sx-ai': { subjects: ['tech'], why: 'An abstract AI concept explained in twelve seconds with one clear metaphor.' },
  'sx-camera': { subjects: ['tech'], why: 'Takes a device apart, lens to photodiode, the way a product breakdown would.' },
  'fd-fund': { subjects: ['founder'], why: 'A founder story told with editorial cut-outs, so it feels designed and not just filmed.' },
  'fd-client': { subjects: ['founder', 'education'], why: 'A talking head that teaches first, the same job a sales video has to do.' },
  'fd-pricing': { subjects: ['founder', 'education'], why: 'Infographics turn a coach’s advice into something viewers can see and remember.' },
  'hl-ai-jobs': { subjects: ['founder', 'tech'], why: 'A documentary-style open that builds its case from press clippings before asking for attention.' },
  'hl-2031': { subjects: ['founder', 'tech'], why: 'One statistic becomes the story, with charts and counters that move with the argument.' },
  'hl-ceo': { subjects: ['founder'], why: 'Map animation and a countdown keep a long story moving toward its payoff.' },
  'hl-crore': { subjects: ['founder'], why: 'An infographic builds piece by piece, so a business structure is easy to follow.' },
  'hl-graduate': { subjects: ['education'], why: 'Cut-out characters turn a career path into a visual story.' },
  'hl-curve': { subjects: ['education'], why: 'Graphs and tables animate in step with the lesson.' },
  'glass-ui': { subjects: ['tech'], why: 'A short 3D interface loop, the kind used in product and SaaS videos.' },
};

const order: Record<FormatId, string[]> = {
  ads: ['av-admissions', 'tl-explee', 'tl-sellbird', 'av-beast', 'fd-client', 'fd-fund', 'sx-ai', 'sx-quantum', 'fd-pricing'],
  youtube: ['hl-ai-jobs', 'hl-2031', 'hl-ceo', 'hl-crore', 'hl-graduate', 'hl-curve'],
  reels: ['fd-fund', 'fd-pricing', 'av-airshow', 'fd-client', 'av-mistake', 'av-vlog', 'tl-explee', 'tl-sellbird', 'tl-sound', 'tl-prompt'],
  motion: ['sx-quantum', 'tl-explee', 'sx-ai', 'glass-ui', 'sx-mirror', 'sx-color', 'sx-camera', 'av-fuel', 'hl-2031', 'hl-crore'],
  unsure: ['hl-ai-jobs', 'av-admissions', 'sx-quantum', 'fd-fund', 'fd-pricing', 'tl-explee', 'sx-mirror'],
};

/** What's included + turnaround. Keep in step with the offers and FAQ in Sales.tsx. */
const plans: Record<FormatId, { name: string; points: string[]; time: string }> = {
  ads: { name: 'Ads & Product Demos', points: ['3 opening hooks to test', 'Direct-response pacing and captions', 'Cutdowns for every placement'], time: 'About a week, depending on length' },
  youtube: { name: 'Long-form YouTube', points: ['Story structure and retention edit', 'Data-viz, kinetic type and B-roll', 'Shorts cut from every episode'], time: 'About a week per video' },
  reels: { name: 'Short-form Retainer', points: ['Monthly reel volume, on schedule', 'Trend-aware hooks and formats', 'One editor who knows your brand'], time: '2–3 days per reel' },
  motion: { name: 'Explainer & Motion', points: ['3D, kinetic type and infographics', 'Sound design and colour', 'Exports for every platform'], time: 'Depends on the 3D work, confirmed on the call' },
  unsure: { name: 'Let’s scope it together', points: ['We pin down the goal and audience', 'I recommend the right format', 'You get a clear quote and timeline'], time: 'Reels take 2–3 days, long-form about a week' },
};

const library = new Map<string, Clip>(allWork.map((c) => [c.id, c]));

export type Match = { clip: Clip; why: string };

export function recommend({ format = 'unsure', subject, goal }: Answers) {
  // "Not sure" still has a goal to go on.
  const list: FormatId =
    format !== 'unsure' ? format : goal === 'leads' ? 'ads' : goal === 'explain' ? 'motion' : 'unsure';
  const fits = (id: string) => !!subject && picks[id].subjects.includes(subject);
  const ids = [...order[list].filter(fits), ...order[list].filter((id) => !fits(id))].slice(0, 3);
  const matches: Match[] = ids.map((id) => ({ clip: library.get(id)!, why: picks[id].why }));

  // Proof follows the goal; without one, the format.
  const proofFor: GoalId = goal ?? (list === 'ads' ? 'leads' : list === 'motion' ? 'explain' : 'views');
  const [hustle, horizon] = caseStudies;
  const nivas = voices.find((v) => v.name === 'Nivas K.')!;
  const proof =
    proofFor === 'leads'
      ? { value: '50+', label: 'paid enrollments for Horizon Aviation Academy', text: `“${horizon.quote}”`, by: `${horizon.person}, ${horizon.client}` }
      : proofFor === 'views'
        ? { value: '16M+', label: 'cross-platform views for Hustle Lifestyle', text: hustle.headline, by: hustle.client }
        : { value: null, label: null, text: `“${nivas.quote}”`, by: `${nivas.name}, ${nivas.role}` };

  return { matches, plan: plans[format], proof, subjectMatched: !subject || fits(ids[0]) };
}

export const labelOf = (list: readonly { id: string; label: string }[], id?: string) => list.find((o) => o.id === id)?.label;
