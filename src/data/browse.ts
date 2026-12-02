export type BrowseDisplaySize = 'standard' | 'large';

export interface BrowseItem {
  objectId: number;
  displaySize: BrowseDisplaySize;
}

// Manual editorial order for the current Browse surface.
// Includes every object already integrated in src/data/objects.ts.
// Future catalogue expansion must happen in data/assets first, not by hiding missing objects.
export const browseItems: BrowseItem[] = [
  { objectId: 85, displaySize: 'large' },
  { objectId: 40, displaySize: 'standard' },
  { objectId: 88, displaySize: 'standard' },
  { objectId: 109, displaySize: 'large' },
  { objectId: 41, displaySize: 'standard' },
  { objectId: 133, displaySize: 'standard' },
  { objectId: 111, displaySize: 'standard' },
  { objectId: 57, displaySize: 'standard' },
  { objectId: 87, displaySize: 'standard' },
  { objectId: 129, displaySize: 'standard' },
  { objectId: 140, displaySize: 'standard' },
  { objectId: 59, displaySize: 'standard' },
];
