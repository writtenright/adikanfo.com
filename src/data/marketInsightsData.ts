/**
 * Deterministic demo data for Market Insights (seeded PRNG — stable across reloads).
 */

const SEED = 0xad1daf0; // mnemonic seed; must be valid hex

function mulberry32(seed: number) {
  return function next() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Seeded stream for predictable multi-series generation. */
function createRng(seed: number) {
  return mulberry32(seed);
}

const priceRng = createRng(SEED);
const regionRng = createRng(SEED + 1);

export type MonthlyPrice = { month: string; shortLabel: string; price: number };

export const ghanaFarmGatePricePerBagGhs = 2_650;
export const ghanaFarmGatePricePerTonneGhs = 42_400;

export const monthlyCocoaPrices: MonthlyPrice[] = [
  { month: 'August 2025', shortLabel: "Aug '25", price: 3_228.75 },
  { month: 'September 2025', shortLabel: "Sep '25", price: 3_228.75 },
  { month: 'October 2025', shortLabel: "Oct '25", price: 3_625 },
  { month: 'November 2025', shortLabel: "Nov '25", price: 3_625 },
  { month: 'December 2025', shortLabel: "Dec '25", price: 3_625 },
  { month: 'January 2026', shortLabel: "Jan '26", price: 3_625 },
  { month: 'February 2026', shortLabel: "Feb '26", price: 2_587 },
  { month: 'March 2026', shortLabel: "Mar '26", price: 2_587 },
  { month: 'April 2026', shortLabel: "Apr '26", price: 2_587 },
  { month: 'May 2026', shortLabel: "May '26", price: 2_587 },
  { month: 'June 2026', shortLabel: "Jun '26", price: 2_587 },
  { month: 'July 2026', shortLabel: "Jul '26", price: 2_587 },
  { month: 'August 2026', shortLabel: "Aug '26", price: 2_587 },
  { month: 'September 1–24, 2026', shortLabel: 'Sep 1–24', price: 2_587 },
  { month: 'September 25, 2026', shortLabel: 'Sep 25', price: ghanaFarmGatePricePerBagGhs },
  { month: 'October 2026', shortLabel: "Oct '26", price: ghanaFarmGatePricePerBagGhs },
  { month: 'November 2026', shortLabel: "Nov '26", price: ghanaFarmGatePricePerBagGhs },
  { month: 'December 2026', shortLabel: "Dec '26", price: ghanaFarmGatePricePerBagGhs },
];

export type RegionProduction = { region: string; volumeMt: number };

const REGION_BASE: { region: string; base: number }[] = [
  { region: 'Western', base: 312_000 },
  { region: 'Ashanti', base: 148_000 },
  { region: 'Eastern', base: 122_000 },
  { region: 'Central', base: 96_000 },
  { region: 'Bono & Ahafo', base: 84_000 },
];

// export const topRegionProduction: RegionProduction[] = REGION_BASE.map(({ region, base }) => {
//   const jitter = 0.92 + regionRng() * 0.16;
//   return { region, volumeMt: Math.round(base * jitter / 1000) * 1000 };
// }).sort((a, b) => b.volumeMt - a.volumeMt);
export const topRegionProduction: RegionProduction[] = [
  { region: 'Western', volumeMt: 324000 },
  { region: 'Ashanti', volumeMt: 156000 },
  { region: 'Eastern', volumeMt: 128000 },
  { region: 'Central', volumeMt: 99000 },
  { region: 'Bono & Ahafo', volumeMt: 87000 },
];

const lastPrice = monthlyCocoaPrices[monthlyCocoaPrices.length - 1]!.price;
const prevPrice = monthlyCocoaPrices[monthlyCocoaPrices.length - 2]!.price;
const priceChangePct = ((lastPrice - prevPrice) / prevPrice) * 100;

// const productionRng = createRng(SEED + 2);
// export const ghanaProductionMt = Math.round((682_000 + productionRng() * 24_000) / 1000) * 1000;
// export const exportVolumeMt = Math.round((ghanaProductionMt * (0.78 + productionRng() * 0.06)) / 1000) * 1000;
export const ghanaProductionMt = 600000;
export const adikanfoAnnualPurchasesMt = 120000;
export const exportVolumeMt = 520000;

export const marketKpis = {
  ghanaFarmGatePricePerBagGhs,
  ghanaFarmGatePricePerTonneGhs,
  ghanaProductionMt,
  adikanfoAnnualPurchasesMt,
  exportVolumeMt,
  priceChangePct: Math.round(priceChangePct * 10) / 10,
  trendUp: lastPrice >= prevPrice,
};

export type IndustryNewsItem = {
  id: string;
  title: string;
  date: string;
  description: string;
};

export const industryNews: IndustryNewsItem[] = [
  {
    id: '1',
    title: 'Harmattan winds ease across southern cocoa belt',
    date: '2026-04-22',
    description:
      'Meteorologists report a milder finish to the dry season, supporting pod development in Western and Central corridors. Farmers’ groups expect steady mid-crop flow if showers hold through May.',
  },
  {
    id: '2',
    title: 'Analysts trim Q3 grind outlook on inventory rebuild',
    date: '2026-04-18',
    description:
      'A consensus note from European processors suggests grind growth may slow to low single digits as North American stocks normalise, keeping origin differentials in focus for Ghana exporters.',
  },
  {
    id: '3',
    title: 'ECOWAS talks advance on regional traceability standards',
    date: '2026-04-11',
    description:
      'Draft language on interoperable farm-gate data is moving toward adoption, which could simplify documentation for cross-border cooperatives and licensed buyers within the next two seasons.',
  },
  {
    id: '4',
    title: 'Forward curves hint at firmer Q4 differentials',
    date: '2026-04-04',
    description:
      'Paper markets priced a modest premium for Q4 liftings as confectionery demand signals stabilise; trade houses note balanced farmer selling in Ghana’s main pools so far this quarter.',
  },
];

export function formatGhs(n: number) {
  return `GH¢${new Intl.NumberFormat('en-GH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n)}`;
}

export function formatMt(n: number) {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);
}
