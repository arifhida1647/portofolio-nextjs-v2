import React from "react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const START_PLAN = [4, 6, 5, 12, 2, 4];
const OPENING_STOCK = 12;
const MONTHLY_RECEIPT = 10;
const USE_PER_BATCH = 2;
const MAX_BATCHES = 15;
const CHART_MAX = 20;

function stockPerMonth(plan: number[]) {
  let stock = OPENING_STOCK;
  return plan.map((batches) => (stock += MONTHLY_RECEIPT - batches * USE_PER_BATCH));
}

export function PlanSimulator() {
  const [plan, setPlan] = React.useState(START_PLAN);
  const stock = stockPerMonth(plan);
  const short = MONTHS.filter((_, i) => stock[i] < 0);

  const change = (idx: number, by: number) =>
    setPlan((cur) =>
      cur.map((v, i) => (i === idx ? Math.min(MAX_BATCHES, Math.max(0, v + by)) : v))
    );

  return (
    <div className="rounded-2xl bg-white p-5 shadow-xl shadow-deep/20 md:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-semibold">Try a production plan</p>
        <button type="button" onClick={() => setPlan(START_PLAN)} className="link text-sm">
          Reset
        </button>
      </div>
      <p aria-live="polite" className="mt-2 min-h-[3rem] text-ink/75">
        {short.length > 0
          ? `Material runs short in ${short.join(", ")}. Make fewer batches there, or earlier.`
          : "Every month has enough material. This plan is safe to commit."}
      </p>

      <p className="mt-4 text-sm text-ink/75">Material left at month end</p>
      <div className="mt-2 grid grid-cols-6 gap-2 md:gap-4">
        {MONTHS.map((month, i) => {
          const isShort = stock[i] < 0;
          const height = Math.max(4, (Math.min(Math.abs(stock[i]), CHART_MAX) / CHART_MAX) * 80);
          return (
            <div key={month} className="text-center">
              <div className="flex h-32 flex-col justify-end">
                <span className={`text-sm tabular-nums ${isShort ? "font-bold" : ""}`}>
                  {isShort ? `−${-stock[i]}` : stock[i]}
                </span>
                <div
                  className={`mt-1 rounded transition-all duration-300 ${isShort ? "bg-deep" : "bg-sky"}`}
                  style={{ height: `${height}%` }}
                />
              </div>
              <p className="mt-2 text-sm font-medium">{month}</p>
              <div className="mt-3 rounded-lg bg-paper">
                <button
                  type="button"
                  aria-label={`Add a batch in ${month}`}
                  onClick={() => change(i, 1)}
                  className="h-9 w-full rounded-lg font-semibold hover:bg-sky"
                >
                  +
                </button>
                <p className="font-semibold tabular-nums">{plan[i]}</p>
                <button
                  type="button"
                  aria-label={`Remove a batch in ${month}`}
                  onClick={() => change(i, -1)}
                  className="h-9 w-full rounded-lg font-semibold hover:bg-sky"
                >
                  −
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-ink/75">
        Batches to produce. Simplified example with sample data.
      </p>
    </div>
  );
}

export default PlanSimulator;
