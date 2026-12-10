export type MonthlyCocoaPrice = {
  period: string;
  label: string;
  bagPriceGhs: number;
  tonnePriceGhs: number;
};

export const currentFarmGatePricePerBagGhs = 2_650;
export const currentFarmGatePricePerTonneGhs = 42_400;

export const monthlyCocoaPrices: MonthlyCocoaPrice[] = [
  { period: 'August 2025', label: "Aug '25", bagPriceGhs: 3_228.75, tonnePriceGhs: 51_660 },
  { period: 'September 2025', label: "Sep '25", bagPriceGhs: 3_228.75, tonnePriceGhs: 51_660 },
  { period: 'October 2025', label: "Oct '25", bagPriceGhs: 3_625, tonnePriceGhs: 58_000 },
  { period: 'November 2025', label: "Nov '25", bagPriceGhs: 3_625, tonnePriceGhs: 58_000 },
  { period: 'December 2025', label: "Dec '25", bagPriceGhs: 3_625, tonnePriceGhs: 58_000 },
  { period: 'January 2026', label: "Jan '26", bagPriceGhs: 3_625, tonnePriceGhs: 58_000 },
  { period: 'February 2026', label: "Feb '26", bagPriceGhs: 2_587, tonnePriceGhs: 41_392 },
  { period: 'March 2026', label: "Mar '26", bagPriceGhs: 2_587, tonnePriceGhs: 41_392 },
  { period: 'April 2026', label: "Apr '26", bagPriceGhs: 2_587, tonnePriceGhs: 41_392 },
  { period: 'May 2026', label: "May '26", bagPriceGhs: 2_587, tonnePriceGhs: 41_392 },
  { period: 'June 2026', label: "Jun '26", bagPriceGhs: 2_587, tonnePriceGhs: 41_392 },
  { period: 'July 2026', label: "Jul '26", bagPriceGhs: 2_587, tonnePriceGhs: 41_392 },
  { period: 'August 2026', label: "Aug '26", bagPriceGhs: 2_587, tonnePriceGhs: 41_392 },
  { period: 'September 1–24, 2026', label: 'Sep 1–24', bagPriceGhs: 2_587, tonnePriceGhs: 41_392 },
  {
    period: 'September 25, 2026',
    label: 'Sep 25',
    bagPriceGhs: currentFarmGatePricePerBagGhs,
    tonnePriceGhs: currentFarmGatePricePerTonneGhs,
  },
  {
    period: 'October 2026',
    label: "Oct '26",
    bagPriceGhs: currentFarmGatePricePerBagGhs,
    tonnePriceGhs: currentFarmGatePricePerTonneGhs,
  },
  {
    period: 'November 2026',
    label: "Nov '26",
    bagPriceGhs: currentFarmGatePricePerBagGhs,
    tonnePriceGhs: currentFarmGatePricePerTonneGhs,
  },
  {
    period: 'December 2026',
    label: "Dec '26",
    bagPriceGhs: currentFarmGatePricePerBagGhs,
    tonnePriceGhs: currentFarmGatePricePerTonneGhs,
  },
];

export function formatGhs(amount: number) {
  return `GH¢${new Intl.NumberFormat('en-GH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}
