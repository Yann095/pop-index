import type { Universe, UniverseId } from '../types/catalogue';

export const universeList: Universe[] = [
  {
    id: 'pop-lives-here',
    slug: 'pop-lives-here',
    name: 'POP LIVES HERE',
    eyebrow: 'Objects for actual rooms',
    shortDescription: 'Pop culture that can genuinely live with you.',
    editorialIntro: 'These objects do not ask you to build a themed room around them. They borrow from mass culture, music, toys and familiar icons, then earn their place through scale, function or design. A pen becomes a lamp. A LEGO brick becomes storage. A record-sleeve image becomes light. The common test is simple: the reference should still matter, but the object has to work in an adult interior after the recognition hit fades.',
    heroObjectId: 85,
    featuredObjectIds: [88, 41, 111],
    objectIds: [85, 87, 88, 41, 129, 111],
  },
  {
    id: 'retro-play',
    slug: 'retro-play',
    name: 'RETRO PLAY',
    eyebrow: 'Gaming culture, kept visible',
    shortDescription: 'Gaming history transformed into objects worth keeping out.',
    editorialIntro: 'Retro Play is not a nostalgia shelf and it is not a page of gaming merchandise. The strongest objects take a familiar language from old hardware, arcades or game publishing and turn it into something physical with its own presence now: a serious keyboard, a mechanical display, a playable mini cabinet or a book that behaves like the cartridge it documents. The thread is less “retro gaming” than design that keeps the culture visible without turning the room into a setup.',
    heroObjectId: 40,
    featuredObjectIds: [109, 133, 57],
    objectIds: [40, 140, 133, 109, 57, 59],
  },
];

export const universes = Object.fromEntries(universeList.map((universe) => [universe.id, universe])) as Record<UniverseId, Universe>;
export const universesBySlug = new Map(universeList.map((universe) => [universe.slug, universe]));
