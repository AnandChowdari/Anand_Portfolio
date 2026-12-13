import type { FormatId } from './guide';

/**
 * Pages to send a prospect: /for/ads, /for/youtube, /for/reels, /for/explainers.
 * Add ?about=founder, education or tech to put matching clips first, e.g. /for/ads?about=tech
 *
 * Also read by vite.config.ts to write each page's link preview, so keep this file free of app imports.
 */
export type Landing = {
  slug: string;
  format: FormatId;
  title: string;
  italic: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
};

export const landings: Landing[] = [
  {
    slug: 'ads',
    format: 'ads',
    title: 'Ads that earn',
    italic: 'the click.',
    intro: 'Ads and product demos cut to hold attention, make the offer clear and lead to one next step.',
    metaTitle: 'Ads & product demos | Anand Chowdari',
    metaDescription: 'Ads and product demos cut to hold attention and make the offer clear. Watch the closest work and share your project.',
  },
  {
    slug: 'youtube',
    format: 'youtube',
    title: 'YouTube people',
    italic: 'finish.',
    intro: 'Long-form editing built around story, pacing and visuals, so viewers have a reason to stay.',
    metaTitle: 'Long-form YouTube editing | Anand Chowdari',
    metaDescription: 'Long-form YouTube editing built around story, pacing and visuals. Watch the closest work and share your project.',
  },
  {
    slug: 'reels',
    format: 'reels',
    title: 'Reels that stop',
    italic: 'the scroll.',
    intro: 'Short-form for founders, creators and brands that want to look sharp every week.',
    metaTitle: 'Reels & short-form editing | Anand Chowdari',
    metaDescription: 'Short-form editing for founders, creators and brands. Watch the closest work and share your project.',
  },
  {
    slug: 'explainers',
    format: 'motion',
    title: 'Hard ideas,',
    italic: 'made simple.',
    intro: '3D and motion design for products, science and technology that are hard to explain in words.',
    metaTitle: '3D & motion explainers | Anand Chowdari',
    metaDescription: '3D and motion design that makes complex products and ideas simple. Watch the closest work and share your project.',
  },
];
