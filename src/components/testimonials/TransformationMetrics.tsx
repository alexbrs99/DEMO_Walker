import type { Transformation } from '../../types/transformation';

interface TransformationMetricsProps {
  transformation: Transformation;
}

export function TransformationMetrics({
  transformation,
}: TransformationMetricsProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {transformation.featuredResults.map((result) => {
        const [headlineStat, ...rest] = result.split(' ');
        const restLabel = rest.join(' ');
        return (
          <div
            key={result}
            className="border border-[#2A2A2A] bg-[#0D0D0D] px-4 py-3.5"
          >
            <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#D4FF3F] sm:text-3xl">
              {headlineStat}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-[#A3A3A3]">
              {restLabel}
            </p>
          </div>
        );
      })}
    </div>
  );
}
