export const STATIONS = [
  {
    id: '1',
    name: 'K11 Art Mall',
    address: '18 Hanoi Rd, Tsim Sha Tsui',
    lat: 22.2976,
    lng: 114.1739,
    fragrances: [
      { id: 'f1', name: 'Chanel No. 5', brand: 'Chanel', stock: 12, price: 50, image: 'https://picsum.photos/seed/chanel/200/200' },
      { id: 'f2', name: 'Dior Sauvage', brand: 'Dior', stock: 0, price: 45, image: 'https://picsum.photos/seed/dior/200/200' },
      { id: 'f3', name: 'Le Labo Santal 33', brand: 'Le Labo', stock: 5, price: 60, image: 'https://picsum.photos/seed/lelabo/200/200' },
    ],
  },
  {
    id: '2',
    name: 'IFC Mall',
    address: '8 Finance St, Central',
    lat: 22.2849,
    lng: 114.1589,
    fragrances: [
      { id: 'f4', name: 'Tom Ford Oud Wood', brand: 'Tom Ford', stock: 8, price: 70, image: 'https://picsum.photos/seed/tomford/200/200' },
      { id: 'f1', name: 'Chanel No. 5', brand: 'Chanel', stock: 3, price: 50, image: 'https://picsum.photos/seed/chanel/200/200' },
    ],
  },
  {
    id: '3',
    name: 'Langham Place',
    address: '8 Argyle St, Mong Kok',
    lat: 22.3184,
    lng: 114.1687,
    fragrances: [
      { id: 'f2', name: 'Dior Sauvage', brand: 'Dior', stock: 15, price: 45, image: 'https://picsum.photos/seed/dior/200/200' },
      { id: 'f5', name: 'Jo Malone Wood Sage & Sea Salt', brand: 'Jo Malone', stock: 2, price: 55, image: 'https://picsum.photos/seed/jomalone/200/200' },
    ],
  },
  {
    id: '4',
    name: 'Times Square',
    address: '1 Matheson St, Causeway Bay',
    lat: 22.2783,
    lng: 114.1823,
    fragrances: [
      { id: 'f3', name: 'Le Labo Santal 33', brand: 'Le Labo', stock: 10, price: 60, image: 'https://picsum.photos/seed/lelabo/200/200' },
      { id: 'f4', name: 'Tom Ford Oud Wood', brand: 'Tom Ford', stock: 4, price: 70, image: 'https://picsum.photos/seed/tomford/200/200' },
    ],
  },
  {
    id: '5',
    name: 'Festival Walk',
    address: '80 Tat Chee Ave, Kowloon Tong',
    lat: 22.3371,
    lng: 114.1744,
    fragrances: [
      { id: 'f1', name: 'Chanel No. 5', brand: 'Chanel', stock: 6, price: 50, image: 'https://picsum.photos/seed/chanel/200/200' },
      { id: 'f5', name: 'Jo Malone Wood Sage & Sea Salt', brand: 'Jo Malone', stock: 12, price: 55, image: 'https://picsum.photos/seed/jomalone/200/200' },
    ],
  },
  {
    id: '6',
    name: 'Harbour City',
    address: '3-27 Canton Rd, Tsim Sha Tsui',
    lat: 22.2951,
    lng: 114.1673,
    fragrances: [
      { id: 'f2', name: 'Dior Sauvage', brand: 'Dior', stock: 20, price: 45, image: 'https://picsum.photos/seed/dior/200/200' },
      { id: 'f4', name: 'Tom Ford Oud Wood', brand: 'Tom Ford', stock: 1, price: 70, image: 'https://picsum.photos/seed/tomford/200/200' },
    ],
  },
  {
    id: '7',
    name: 'Elements',
    address: '1 Austin Rd W, West Kowloon',
    lat: 22.3048,
    lng: 114.1615,
    fragrances: [
      { id: 'f3', name: 'Le Labo Santal 33', brand: 'Le Labo', stock: 8, price: 60, image: 'https://picsum.photos/seed/lelabo/200/200' },
      { id: 'f1', name: 'Chanel No. 5', brand: 'Chanel', stock: 5, price: 50, image: 'https://picsum.photos/seed/chanel/200/200' },
    ],
  },
  {
    id: '8',
    name: 'New Town Plaza',
    address: '18-19 Sha Tin Centre St, Sha Tin',
    lat: 22.3815,
    lng: 114.1884,
    fragrances: [
      { id: 'f5', name: 'Jo Malone Wood Sage & Sea Salt', brand: 'Jo Malone', stock: 14, price: 55, image: 'https://picsum.photos/seed/jomalone/200/200' },
      { id: 'f2', name: 'Dior Sauvage', brand: 'Dior', stock: 7, price: 45, image: 'https://picsum.photos/seed/dior/200/200' },
    ],
  },
];

export const SUBSCRIPTION_PLANS = [
  {
    id: 'plan_1',
    name: 'Explorer Plan',
    sprays: 5,
    price: 100,
    currency: 'HKD',
    description: 'Perfect for trying out new scents occasionally.',
  },
  {
    id: 'plan_2',
    name: 'Enthusiast Plan',
    sprays: 12,
    price: 200,
    currency: 'HKD',
    description: 'For the daily fragrance lover. Best value.',
    popular: true,
  },
];
