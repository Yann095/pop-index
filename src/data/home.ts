export interface HomeConfig {
  heroObjectId: number;
  featuredObjectIds: number[];
  universeIds: Array<'pop-lives-here' | 'retro-play'>;
  copy: {
    eyebrow: string;
    headline: string;
    deck: string;
    primaryCta: string;
    featuredEyebrow: string;
    featuredTitle: string;
    universesEyebrow: string;
    universesTitle: string;
    browseEyebrow: string;
    browseTitle: string;
    browseDeck: string;
    browseCta: string;
  };
}

// POP INDEX V1 — brand copy aligned with Media Kit V4.
// Object / universe choices and their order remain manual and data-driven here.
export const home: HomeConfig = {
  heroObjectId: 88,
  featuredObjectIds: [85, 40, 57],
  universeIds: ['pop-lives-here', 'retro-play'],
  copy: {
    eyebrow: 'Objects · Culture · Design · Editions',
    headline: 'Pop culture. Remarkable objects.',
    deck: 'A curated index of design, editions and objects worth discovering.',
    primaryCta: 'Explore the index →',
    featuredEyebrow: 'Selected objects',
    featuredTitle: 'Three objects. Three reasons to look closer.',
    universesEyebrow: 'Our universes',
    universesTitle: 'Two ways into the index.',
    browseEyebrow: 'The full index',
    browseTitle: 'Browse every object.',
    browseDeck: 'Remarkable objects from pop culture, curated for their design, story and presence.',
    browseCta: 'Browse the index →',
  },
};
