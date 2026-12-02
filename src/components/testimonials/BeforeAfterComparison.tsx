import type { Transformation } from '../../types/transformation';

interface BeforeAfterComparisonProps {
  transformation: Transformation;
}

export function BeforeAfterComparison({
  transformation,
}: BeforeAfterComparisonProps) {
  const panels = [
    {
      badge: 'BEFORE',
      sublabel: transformation.beforeLabel,
      metrics: transformation.beforeMetrics,
      isAfter: false,
    },
    {
      badge: 'AFTER',
      sublabel: transformation.afterLabel,
      metrics: transformation.afterMetrics,
      isAfter: true,
    },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {panels.map((panel) => (
          <div
            key={panel.badge}
            className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden border bg-[#0D0D0D] p-3.5 sm:p-5 bg-diagonal-tech ${
              panel.isAfter ? 'border-[#D4FF3F]/60' : 'border-[#2A2A2A]'
            }`}
          >
            {/* Top label bar */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${
                  panel.isAfter
                    ? 'bg-[#D4FF3F] text-[#0D0D0D]'
                    : 'border border-[#333333] bg-[#181818] text-[#F5F5F5]'
                }`}
              >
                {panel.badge}
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A3A3A3] sm:inline">
                {panel.sublabel}
              </span>
            </div>

            {/* Neutral editorial silhouette / camera framing guide */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative mx-auto my-2 flex w-full flex-1 items-center justify-center border border-dashed border-[#2A2A2A]"
            >
              <svg
                viewBox="0 0 120 180"
                className="h-3/4 w-auto opacity-30"
                fill="none"
              >
                <circle
                  cx="60"
                  cy="34"
                  r="15"
                  stroke={panel.isAfter ? '#D4FF3F' : '#A3A3A3'}
                  strokeWidth="1.5"
                />
                <path
                  d={
                    panel.isAfter
                      ? 'M26 70C26 58 40 52 60 52C80 52 94 58 94 70L88 122H32L26 70Z'
                      : 'M30 72C30 60 43 54 60 54C77 54 90 60 90 72L86 122H34L30 72Z'
                  }
                  stroke={panel.isAfter ? '#D4FF3F' : '#A3A3A3'}
                  strokeWidth="1.5"
                />
                <line
                  x1="46"
                  y1="122"
                  x2="42"
                  y2="170"
                  stroke={panel.isAfter ? '#D4FF3F' : '#A3A3A3'}
                  strokeWidth="1.5"
                />
                <line
                  x1="74"
                  y1="122"
                  x2="78"
                  y2="170"
                  stroke={panel.isAfter ? '#D4FF3F' : '#A3A3A3'}
                  strokeWidth="1.5"
                />
              </svg>
              <span className="absolute bottom-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#A3A3A3]">
                PHOTO PLACEHOLDER · 3:4
              </span>
            </div>

            {/* Comparable metric snapshot */}
            <dl className="relative z-10 space-y-1 border-t border-[#2A2A2A] bg-[#0D0D0D]/90 pt-2.5 text-[11px] sm:text-xs">
              {panel.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-baseline justify-between gap-2"
                >
                  <dt className="truncate text-[#A3A3A3]">{metric.label}</dt>
                  <dd
                    className={`shrink-0 font-mono font-semibold ${
                      panel.isAfter ? 'text-[#D4FF3F]' : 'text-[#F5F5F5]'
                    }`}
                  >
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <p className="text-[11px] uppercase tracking-[0.12em] text-[#A3A3A3]">
        {transformation.disclosure} · Replaceable 3:4 neutral comparison frames
      </p>
    </div>
  );
}
