export interface ShowroomCoordinates {
  readonly lat: number;
  readonly lng: number;
}

export interface BrandConfig {
  readonly nameEN: string;
  readonly taglineEN: string;
  readonly locationEN: string;
  readonly hoursEN: string;
  readonly phoneDisplay: string;
  readonly whatsappNumber: string;
  readonly mapsUrl: string;
  readonly showroomCoordinates: ShowroomCoordinates;
}

export const BRAND_CONFIG = {
  nameEN: 'Garland Trading',
  taglineEN: 'Silver, considered.',
  locationEN:
    'Park Shop - 12 Street - near Abu Shagara - Bu Shaghara - Hay Al Qasimiah - Sharjah - United Arab Emirates',
  hoursEN: 'Monday – Sunday, 9:30 AM – 1:00 PM, 5:00 PM – 11:30 PM',
  phoneDisplay: '+971 50 422 8083',
  whatsappNumber: '971504228083',
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=25.3392,55.3877',
  showroomCoordinates: {
    lat: 25.3392,
    lng: 55.3877,
  },
} as const satisfies BrandConfig;
