import SEO from '../components/SEO';
import {
  currentFarmGatePricePerBagGhs,
  currentFarmGatePricePerTonneGhs,
  formatGhs,
  monthlyCocoaPrices,
} from '../utils/marketInsightsData';

const chartWidth = 960;
const chartHeight = 360;
const chartMargins = { top: 24, right: 24, bottom: 96, left: 120 };
const chartMin = 2_400;
const chartMax = 3_800;
const yTicks = [2_500, 3_000, 3_500];
const plotWidth = chartWidth - chartMargins.left - chartMargins.right;
const plotHeight = chartHeight - chartMargins.top - chartMargins.bottom;

function getPoint(index: number, price: number) {
  return {
    x: chartMargins.left + (plotWidth * index) / (monthlyCocoaPrices.length - 1),
    y: chartMargins.top + (plotHeight * (chartMax - price)) / (chartMax - chartMin),
  };
}

function PriceHistoryChart() {
  const points = monthlyCocoaPrices.map((item, index) => getPoint(index, item.bagPriceGhs));

  return (
    <div className="overflow-x-auto" role="region" aria-label="Scrollable cocoa price chart">
      <svg
        className="block h-auto w-[960px] max-w-none"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        role="img"
        aria-label="Monthly Ghana cocoa farm gate price per 64kg bag from August 2025 to December 2026"
      >
        {yTicks.map((tick) => {
          const y = chartMargins.top + (plotHeight * (chartMax - tick)) / (chartMax - chartMin);
          return (
            <g key={tick}>
              <line
                x1={chartMargins.left}
                x2={chartWidth - chartMargins.right}
                y1={y}
                y2={y}
                stroke="#e5ded5"
                strokeDasharray="4 4"
              />
              <text
                x={chartMargins.left - 12}
                y={y}
                textAnchor="end"
                dominantBaseline="middle"
                fill="#4b2e2a"
                fontSize="12"
              >
                {formatGhs(tick)}
              </text>
            </g>
          );
        })}
        <line
          x1={chartMargins.left}
          x2={chartMargins.left}
          y1={chartMargins.top}
          y2={chartHeight - chartMargins.bottom}
          stroke="#9c8b7b"
        />
        <line
          x1={chartMargins.left}
          x2={chartWidth - chartMargins.right}
          y1={chartHeight - chartMargins.bottom}
          y2={chartHeight - chartMargins.bottom}
          stroke="#9c8b7b"
        />
        <polyline
          points={points.map(({ x, y }) => `${x},${y}`).join(' ')}
          fill="none"
          stroke="#4b2e2a"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {monthlyCocoaPrices.map((item, index) => {
          const { x, y } = points[index];
          const labelY = chartHeight - chartMargins.bottom + 16;
          return (
            <g key={item.period}>
              <circle cx={x} cy={y} r="4" fill="#2f6a3a" stroke="white" strokeWidth="2">
                <title>
                  {item.period}: {formatGhs(item.bagPriceGhs)} per 64kg bag;{' '}
                  {formatGhs(item.tonnePriceGhs)} per tonne
                </title>
              </circle>
              <text
                x={x}
                y={labelY}
                transform={`rotate(-45 ${x} ${labelY})`}
                textAnchor="end"
                fill="#4b2e2a"
                fontSize="11"
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function MarketInsights() {
  return (
    <>
      <SEO
        title="Market Insights"
        description="Ghana cocoa farm gate prices for the 2025/26 and 2026/27 crop seasons."
      />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-farmgreen">Market insights</p>
          <h1 className="mt-2 text-3xl font-bold text-cocoa">Ghana Cocoa Farm Gate Price</h1>
          <p className="mt-3 max-w-3xl text-gray-700">
            The 2026/27 crop season price took effect on September 25, 2026. October, November, and
            December 2026 are all priced at {formatGhs(currentFarmGatePricePerBagGhs)} per 64kg bag.
          </p>
        </header>

        <section className="mb-10 grid gap-4 sm:grid-cols-2" aria-label="Current farm gate prices">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-600">Per 64kg bag</p>
            <p className="mt-2 text-3xl font-bold tabular-nums text-cocoa">
              {formatGhs(currentFarmGatePricePerBagGhs)}
            </p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-600">Per tonne</p>
            <p className="mt-2 text-3xl font-bold tabular-nums text-cocoa">
              {formatGhs(currentFarmGatePricePerTonneGhs)}
            </p>
          </div>
        </section>

        <section className="rounded-xl border bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-xl font-bold text-cocoa">Producer price trend</h2>
          <p className="mt-1 text-sm text-gray-600">
            August 2025–December 2026 · 2025/26 and 2026/27 crop seasons · GH¢ per 64kg bag
          </p>
          <div className="mt-5">
            <PriceHistoryChart />
          </div>
          <p className="mt-4 text-sm text-gray-600">
            September 2026 changed from {formatGhs(2_587)} through September 24 to{' '}
            {formatGhs(currentFarmGatePricePerBagGhs)} effective September 25.
          </p>
        </section>

        <details className="mt-6 rounded-xl border bg-white p-5 shadow-sm">
          <summary className="cursor-pointer font-semibold text-cocoa">View monthly price details</summary>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b text-gray-600">
                  <th scope="col" className="px-3 py-2">Period</th>
                  <th scope="col" className="px-3 py-2 text-right">Per 64kg bag</th>
                  <th scope="col" className="px-3 py-2 text-right">Per tonne</th>
                </tr>
              </thead>
              <tbody>
                {monthlyCocoaPrices.map((item) => (
                  <tr key={item.period} className="border-b last:border-0">
                    <th scope="row" className="px-3 py-2 font-medium">{item.period}</th>
                    <td className="px-3 py-2 text-right tabular-nums">{formatGhs(item.bagPriceGhs)}</td>
                    <td className="px-3 py-2 text-right tabular-nums">{formatGhs(item.tonnePriceGhs)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </>
  );
}
