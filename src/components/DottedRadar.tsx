interface DottedRadarProps {
  className?: string;
  animated?: boolean;
  speed?: "fast" | "slow";
  fadeBottom?: boolean;
  label?: string;
}

interface Dot {
  cx: number;
  cy: number;
  delay: number;
  slowDelay: number;
  baseOpacity: number;
}

const WIDTH = 360;
const HEIGHT = 184;
const CENTER_X = 180;
const CENTER_Y = 184;
const OUTER_R = 170;
const STEP = 8;
const DOT_R = 2.15;

// Precompute uniform dot-matrix points inside the two concentric semicircular bands
// matching public/radar.png (inner band: 0.24R–0.50R, outer band: 0.72R–1.00R)
const DOTS: Dot[] = (() => {
  const points: Dot[] = [];
  for (let y = 10; y <= CENTER_Y - 2; y += STEP) {
    for (let x = 10; x <= WIDTH - 10; x += STEP) {
      const dx = x - CENTER_X;
      const dy = CENTER_Y - y;
      const dist = Math.hypot(dx, dy);
      const norm = dist / OUTER_R;

      const inInnerBand = norm >= 0.24 && norm <= 0.5;
      const inOuterBand = norm >= 0.72 && norm <= 1.0;

      if (inInnerBand || inOuterBand) {
        const angle = Math.atan2(dy, -dx) / Math.PI;
        const delay = Number((angle * 1.1).toFixed(2));
        // Quantized step delay for slow, deliberate stepped sweep
        const quantizedAngle = Math.floor(angle * 12) / 12;
        const slowDelay = Number((quantizedAngle * 3.8).toFixed(2));
        const fromBottom = dy / OUTER_R;
        const baseOpacity = Number(
          Math.max(0.05, Math.min(1, fromBottom / 0.45)).toFixed(2)
        );
        points.push({ cx: x, cy: y, delay, slowDelay, baseOpacity });
      }
    }
  }
  return points;
})();

export function DottedRadar({
  className = "w-full h-auto",
  animated = false,
  speed = "fast",
  fadeBottom = false,
  label = "Radar semicircular dot-matrix mark",
}: DottedRadarProps) {
  const animClass = animated
    ? speed === "slow"
      ? "radar-dot-slow"
      : "radar-dot-pulse"
    : undefined;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={`block ${className}`}
      shapeRendering="geometricPrecision"
      role="img"
      aria-label={label}
    >
      {DOTS.map((dot, idx) => (
        <circle
          key={idx}
          cx={dot.cx}
          cy={dot.cy}
          r={DOT_R}
          fill="#FFFFFF"
          fillOpacity={fadeBottom ? dot.baseOpacity : 1}
          className={animClass}
          style={
            animated
              ? {
                  animationDelay: `${speed === "slow" ? dot.slowDelay : dot.delay}s`,
                }
              : undefined
          }
        />
      ))}
    </svg>
  );
}
