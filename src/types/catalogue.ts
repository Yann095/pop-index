export type Availability = 'IN STOCK' | 'PREORDER' | 'LIMITED' | 'SOLD OUT' | 'VINTAGE / SECOND HAND' | 'UNKNOWN';
export type CommercialPath = 'ACTIVE RETAIL' | 'PREMIUM RETAIL' | 'REPEATABLE SECONDARY' | 'HALO / ARCHIVE' | 'UNKNOWN';
export type AffiliateStatus = 'NOT CHECKED' | 'NO PROGRAM' | 'PROGRAM FOUND' | 'APPLIED' | 'ACTIVE' | 'DIRECT DEAL' | null;
export type UniverseId = 'pop-lives-here' | 'retro-play';

export interface ObjectImageRef {
  role: 'hero' | 'detail' | 'context';
  file: string;
  alt: string;
}

export interface Offer {
  merchant: string;
  url: string;
  price: number | null;
  currency: 'EUR' | 'USD' | 'GBP' | 'JPY' | 'Other';
  availability: Availability;
  commercialPath: CommercialPath;
  affiliateStatus: AffiliateStatus;
  lastVerified: string;
}

export interface CatalogueObject {
  id: number;
  slug: string;
  name: string;
  brand: string;
  culture: string;
  yearEdition: string;
  whyItsHere: string;
  cultureNote: string;
  displayIdea: string;
  specs: string;
  images: ObjectImageRef[];
  universeIds: UniverseId[];
  relatedObjectIds: number[];
  offer: Offer;
}

export interface Universe {
  id: UniverseId;
  slug: UniverseId;
  name: string;
  shortDescription: string;
  editorialIntro: string;
  heroObjectId: number;
  featuredObjectIds: number[];
  objectIds: number[];
  eyebrow?: string;
  visualDirection?: string;
}
