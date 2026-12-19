import type { IntervalChartData } from "@/content/resume";

interface IntervalChartProps {
  data: IntervalChartData;
}

// The two series differ by color and by shape (ring vs. solid dot), so color is never the only cue.
const SERIES_STYLES = [
  { line: "bg-muted", dot: "border-muted bg-surface" },
  { line: "bg-accent", dot: "border-accent bg-accent" },
];

// Dots with confidence-interval lines on one shared axis. Built from HTML so labels keep their size on phones.
export default function IntervalChart({ data }: IntervalChartProps) {
  const position = (value: number) => ((value - data.min) / (data.max - data.min)) * 100;

  return (
    <figure>
      <figcaption className="text-base font-medium">{data.title}</figcaption>
      <div role="img" aria-label={data.summary} className="mt-3">
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          {data.series.map((name, index) => (
            <span key={name} className="inline-flex items-center gap-2">
              <span className={`h-3 w-3 rounded-full border-2 ${SERIES_STYLES[index].dot}`} />
              {name}
            </span>
          ))}
        </div>

        <div className="mt-5 grid gap-5">
          {data.rows.map((row) => (
            <div key={row.label} className="grid gap-x-5 gap-y-2 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-center">
              <p className="text-sm leading-snug">
                <span className="font-medium">{row.label}</span>{" "}
                <span className="text-muted sm:block">{row.detail}</span>
              </p>
              <div className="grid gap-1.5">
                {row.estimates.map((estimate, index) => (
                  <div key={data.series[index]} className="grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-3">
                    <span className="relative block h-5">
                      {data.ticks.map((tick) => (
                        <span key={tick} className="absolute -inset-y-1 w-px bg-rule" style={{ left: `${position(tick)}%` }} />
                      ))}
                      <span
                        className={`absolute top-1/2 h-1 -translate-y-1/2 rounded-full ${SERIES_STYLES[index].line}`}
                        style={{ left: `${position(estimate.low)}%`, width: `${position(estimate.high) - position(estimate.low)}%` }}
                      />
                      <span
                        className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${SERIES_STYLES[index].dot}`}
                        style={{ left: `${position(estimate.value)}%` }}
                      />
                    </span>
                    <span className="text-right font-mono text-sm tabular-nums">{estimate.value.toFixed(3)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="grid gap-x-5 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
            <div className="grid grid-cols-[minmax(0,1fr)_3rem] gap-3 sm:col-start-2">
              <span className="relative block h-4 font-mono text-xs text-muted">
                {data.ticks.map((tick) => (
                  <span key={tick} className="absolute -translate-x-1/2" style={{ left: `${position(tick)}%` }}>
                    {tick.toFixed(2)}
                  </span>
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{data.note}</p>
    </figure>
  );
}
