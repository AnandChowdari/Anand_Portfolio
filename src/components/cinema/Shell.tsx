import React, { useEffect } from 'react';
import { Cursor } from './primitives';
import { StickyCTA } from './Sales';
import { Footer } from './Sections';

/** Shared page frame: grain, cursor, floating booking button and footer. */
export default function Shell({ title, cta = true, children }: { title: string; cta?: boolean; children: React.ReactNode }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return (
    <div className="grain relative min-h-screen bg-ink text-bone overflow-x-clip">
      <Cursor />
      {cta && <StickyCTA />}
      <main>{children}</main>
      <Footer />
    </div>
  );
}
