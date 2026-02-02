import type { CSSProperties } from 'react';

const PETAL_COUNT = 200;
const palette = [
  '#ff9cc8',
  '#ffd1e6',
  '#ffc2da',
  '#ff86b8',
  '#ffb6d6',
  '#ffd8ea',
  '#ff7aa8',
  '#ff90be',
];

const random = (seed: number) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

const petals = Array.from({ length: PETAL_COUNT }, (_, index) => {
  const x = random(index + 1) * 100;
  const size = 6 + random(index + 11) * 16;
  const duration = 7 + random(index + 21) * 7;
  const delay = -random(index + 31) * 16;
  const drift = (random(index + 41) * 2 - 1) * 80;
  const spin = 140 + random(index + 51) * 420;

  return {
    id: index,
    x: `${x.toFixed(2)}%`,
    size: `${size.toFixed(1)}px`,
    color: palette[index % palette.length],
    delay: `${delay.toFixed(2)}s`,
    duration: `${duration.toFixed(2)}s`,
    drift: `${drift.toFixed(1)}px`,
    spin: `${spin.toFixed(0)}deg`,
  };
});

type FullScreenConfettiProps = {
  active: boolean;
};

export default function FullScreenConfetti({ active }: FullScreenConfettiProps) {
  if (!active) return null;

  return (
    <div className="petal-layer" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="petal"
          style={
            {
              '--x': petal.x,
              '--size': petal.size,
              '--color': petal.color,
              '--delay': petal.delay,
              '--duration': petal.duration,
              '--drift': petal.drift,
              '--spin': petal.spin,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
