import type { Availability, Offer } from '../types/catalogue';

const availabilityLabels: Record<Availability, string> = {
  'IN STOCK': 'In stock',
  PREORDER: 'Preorder',
  LIMITED: 'Limited availability',
  'SOLD OUT': 'Sold out',
  'VINTAGE / SECOND HAND': 'Secondary market',
  UNKNOWN: 'Availability unknown',
};

export function formatPrice(offer: Offer) {
  if (offer.price === null) return null;
  return new Intl.NumberFormat('en-FR', {
    style: 'currency',
    currency: offer.currency === 'Other' ? 'EUR' : offer.currency,
    maximumFractionDigits: offer.price % 1 === 0 ? 0 : 2,
  }).format(offer.price);
}

export function formatAvailability(value: Availability) {
  return availabilityLabels[value];
}

export function formatVerifiedDate(iso: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${iso}T12:00:00Z`));
}
