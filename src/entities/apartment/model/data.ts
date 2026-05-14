import { Apartment, ApartmentStatus, ApartmentView } from './types';

const projectMap = [
  { id: 'qasr-mirzo-ulugbek', name: 'QASR Mirzo Ulugbek', basePrice: 2400 },
  { id: 'qasr-yunusabad-residences', name: 'QASR Yunusabad Residences', basePrice: 1850 },
  { id: 'qasr-chilanzar-court', name: 'QASR Chilanzar Court', basePrice: 2100 },
  { id: 'qasr-villa-bostonliq', name: 'QASR Villa Bostonliq', basePrice: 4200 },
];

const features = [
  'Floor-to-ceiling windows',
  'Smart climate control',
  'Walk-in dressing',
  'Italian kitchen',
  'Private terrace',
  'Marble bathroom',
  'En-suite master',
  'Underfloor heating',
  'Private elevator',
  'Library nook',
  'Wine fridge',
  'Steam shower',
];

const views: ApartmentView[] = ['city', 'mountain', 'garden', 'panorama'];

function pickFeatures(seed: number, count: number) {
  const r = (n: number) => {
    let s = (seed * 9301 + n * 49297) >>> 0;
    s = (s ^ (s >>> 16)) * 2246822507;
    return ((s >>> 0) % features.length);
  };
  const out = new Set<string>();
  for (let i = 0; out.size < count && i < count * 5; i++) {
    out.add(features[r(i)]);
  }
  return Array.from(out);
}

export const APARTMENTS: Apartment[] = (() => {
  const list: Apartment[] = [];
  let i = 0;
  for (const proj of projectMap) {
    for (let rooms = 1; rooms <= 5; rooms++) {
      const units = 3;
      for (let u = 0; u < units; u++) {
        i++;
        const baseAreaByRooms = { 1: 48, 2: 78, 3: 116, 4: 168, 5: 240 } as const;
        const area = baseAreaByRooms[rooms as 1 | 2 | 3 | 4 | 5] + ((i * 7) % 18) - 4;
        const floor = ((i * 13) % 28) + 4;
        const priceMod = 1 + (floor / 100) + (rooms >= 4 ? 0.18 : 0);
        const pricePerSqm = Math.round(proj.basePrice * priceMod);
        const view = views[(i + rooms) % views.length];
        const status: ApartmentStatus =
          (i % 11 === 0) ? 'sold' : (i % 7 === 0) ? 'reserved' : 'available';
        list.push({
          id: `${proj.id}-${rooms}r-${u}-${i}`,
          projectId: proj.id,
          projectName: proj.name,
          rooms: rooms as 1 | 2 | 3 | 4 | 5,
          area,
          floor,
          pricePerSqm,
          status,
          view,
          features: pickFeatures(i, 4 + (rooms >= 3 ? 2 : 0)),
          planSeed: i * 31,
          artSeed: i * 17,
        });
      }
    }
  }
  return list;
})();

export const TOTAL_PRICE_RANGE = {
  min: Math.min(...APARTMENTS.map((a) => a.area * a.pricePerSqm)),
  max: Math.max(...APARTMENTS.map((a) => a.area * a.pricePerSqm)),
};

export const AREA_RANGE = {
  min: Math.min(...APARTMENTS.map((a) => a.area)),
  max: Math.max(...APARTMENTS.map((a) => a.area)),
};
