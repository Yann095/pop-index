export type BrowseDisplaySize = 'standard' | 'large';
export type BrowseFilter = 'design' | 'games' | 'editions' | 'music' | 'tech' | 'collectibles';

export interface BrowseItem {
  objectId: number;
  displaySize: BrowseDisplaySize;
  filters: BrowseFilter[];
}

// Manual editorial order and lightweight V1 discovery tags.
// These tags are navigation aids, not a new catalogue taxonomy.
export const browseItems: BrowseItem[] = [
  { objectId: 85, displaySize: 'large', filters: ['design'] },
  { objectId: 40, displaySize: 'standard', filters: ['games', 'tech'] },
  { objectId: 88, displaySize: 'standard', filters: ['design', 'music'] },
  { objectId: 109, displaySize: 'large', filters: ['games', 'collectibles'] },
  { objectId: 41, displaySize: 'standard', filters: ['music', 'tech'] },
  { objectId: 133, displaySize: 'standard', filters: ['games', 'tech'] },
  { objectId: 111, displaySize: 'standard', filters: ['design', 'collectibles'] },
  { objectId: 57, displaySize: 'standard', filters: ['editions', 'games', 'collectibles'] },
  { objectId: 87, displaySize: 'standard', filters: ['design'] },
  { objectId: 129, displaySize: 'standard', filters: ['music', 'tech', 'collectibles'] },
  { objectId: 140, displaySize: 'standard', filters: ['games', 'tech'] },
  { objectId: 59, displaySize: 'standard', filters: ['editions', 'games', 'collectibles'] },
];

export const browseFilters: Array<{ id: 'all' | BrowseFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'design', label: 'Design' },
  { id: 'games', label: 'Games' },
  { id: 'editions', label: 'Editions' },
  { id: 'music', label: 'Music' },
  { id: 'tech', label: 'Tech' },
  { id: 'collectibles', label: 'Collectibles' },
];
