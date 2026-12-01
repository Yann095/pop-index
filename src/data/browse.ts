export type BrowseDisplaySize = 'standard' | 'large';

export interface BrowseItem {
  objectId: number;
  displaySize: BrowseDisplaySize;
}

// Manual editorial order for the V0 Browse surface.
// Change order here; the page layout follows the data.
export const browseItems: BrowseItem[] = [
  { objectId: 85, displaySize: 'large' },
  { objectId: 40, displaySize: 'standard' },
  { objectId: 88, displaySize: 'standard' },
  { objectId: 109, displaySize: 'large' },
  { objectId: 41, displaySize: 'standard' },
  { objectId: 133, displaySize: 'standard' },
  { objectId: 111, displaySize: 'standard' },
  { objectId: 57, displaySize: 'standard' },
];
