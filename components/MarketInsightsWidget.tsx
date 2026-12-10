import Link from 'next/link';
import {
  currentFarmGatePricePerBagGhs,
  currentFarmGatePricePerTonneGhs,
  formatGhs,
} from '../utils/marketInsightsData';

export default function MarketInsightsWidget() {
  return (
    <section className="max-w-6xl mx-auto px-6 mt-8" aria-labelledby="market-snapshot-title">
      <div className="rounded-xl bg-cocoa p-6 text-white shadow-md sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/75">Market snapshot</p>
            <h2 id="market-snapshot-title" className="mt-1 text-xl font-bold">
              Ghana Cocoa Farm Gate Price
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Effective September 25, 2026 · 2026/27 crop season
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:min-w-[26rem]">
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-sm text-white/75">Per 64kg bag</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">
                {formatGhs(currentFarmGatePricePerBagGhs)}
              </p>
            </div>
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-sm text-white/75">Per tonne</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">
                {formatGhs(currentFarmGatePricePerTonneGhs)}
              </p>
            </div>
          </div>
        </div>
        <Link
          href="/market-insights"
          className="mt-5 inline-block font-medium text-white underline underline-offset-4 hover:text-cream"
        >
          View market price history
        </Link>
      </div>
    </section>
  );
}
