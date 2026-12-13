import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { formats, goals, labelOf, subjects, type Answers } from '@/data/guide';

/** What the visitor has told us so far. Shared by the guide, the booking brief and the contact form. */
export type Brief = Answers & {
  details: string;
  link: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
};

const empty: Brief = { details: '', link: '', timeline: '', budget: '', name: '', email: '' };

const BriefCtx = createContext<{ brief: Brief; update: (p: Partial<Brief>) => void }>({ brief: empty, update: () => {} });
export const useBrief = () => useContext(BriefCtx);

export function BriefProvider({ children }: { children: React.ReactNode }) {
  const [brief, setBrief] = useState(empty);
  const update = useCallback((p: Partial<Brief>) => setBrief((b) => ({ ...b, ...p })), []);
  const value = useMemo(() => ({ brief, update }), [brief, update]);
  return <BriefCtx.Provider value={value}>{children}</BriefCtx.Provider>;
}

/** Plain-text summary, used in the email and Calendly's notes field. Empty answers are left out. */
export function briefToText(b: Brief) {
  return [
    ['Making', labelOf(formats, b.format)],
    ['About', labelOf(subjects, b.subject)],
    ['Goal', labelOf(goals, b.goal)],
    ['Timeline', b.timeline],
    ['Budget', b.budget.trim()],
    ['Link', b.link.trim()],
    ['Details', b.details.trim()],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
}

/** Calendly URL with the visitor's details filled in (a1 = the event's first custom question). */
export function calendlyUrl(base: string, b?: Brief) {
  const q: Record<string, string> = {
    hide_gdpr_banner: '1',
    background_color: '0f0d0b',
    text_color: 'ede6da',
    primary_color: 'ff5a36',
  };
  if (b) {
    q.name = b.name.trim();
    q.email = b.email.trim();
    // Keep the URL short enough for every browser; non-Latin text grows ~9x when encoded.
    // Array.from splits by character, so emoji are never cut in half.
    let notes = Array.from(briefToText(b));
    while (encodeURIComponent(notes.join('')).length > 5000) notes = notes.slice(0, Math.floor(notes.length * 0.9));
    q.a1 = notes.join('');
  }
  return `${base}?${Object.entries(q)
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('&')}`;
}
