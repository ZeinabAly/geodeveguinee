'use client';

import { useTranslations } from 'next-intl';

interface MiningCycleProps {
  active: number;
  onSelect?: (index: number) => void;
}

const colors = ['#0b2340', '#083a7a', '#0058c0', '#09708c', '#0e8060', '#108818'];

function point(radius: number, degrees: number) {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return `${(200 + radius * Math.cos(angle)).toFixed(2)} ${(200 + radius * Math.sin(angle)).toFixed(2)}`;
}

/** Roue des six étapes du cycle minier. Sans `onSelect`, elle est purement illustrative. */
export function MiningCycle({ active, onSelect }: MiningCycleProps) {
  const t = useTranslations('Showcase.MiningCycle');
  const steps = t.raw('steps') as string[];

  return (
    <div className="relative mx-auto w-full max-w-100">
      <svg
        viewBox="0 0 400 400"
        className="h-auto w-full"
        aria-hidden={onSelect ? undefined : true}
      >
        {steps.map((step, index) => {
          const start = index * 60 + 1;
          const end = start + 58;
          const selected = index === active;
          const [x, y] = point(137, start + 29).split(' ');

          return (
            <g
              key={step}
              role={onSelect ? 'button' : undefined}
              tabIndex={onSelect ? 0 : undefined}
              aria-label={onSelect ? step : undefined}
              aria-pressed={onSelect ? selected : undefined}
              onClick={() => onSelect?.(index)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelect?.(index);
                }
              }}
              className={`origin-center transition-transform duration-300 ${onSelect ? 'cursor-pointer hover:scale-[1.03]' : ''} ${selected ? 'scale-[1.04]' : ''}`}
            >
              <path
                d={`M ${point(180, start)} A 180 180 0 0 1 ${point(180, end)} L ${point(95, end)} A 95 95 0 0 0 ${point(95, start)} Z`}
                fill={colors[index]}
                stroke={selected ? '#f8b808' : 'white'}
                strokeWidth={selected ? 3 : 1}
              />
              <text x={x} y={y} textAnchor="middle" fill="white" className="font-bold">
                <tspan x={x} dy="-2" fontSize="17">
                  0{index + 1}
                </tspan>
                <tspan x={x} dy="15" fontSize="10">
                  {step}
                </tspan>
              </text>
            </g>
          );
        })}
        <circle cx="200" cy="200" r="80" fill="white" />
        <image href="/images/logo-gdg.png" x="142" y="177" width="116" height="46" />
      </svg>
    </div>
  );
}
