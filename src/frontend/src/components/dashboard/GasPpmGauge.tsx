import { useMemo, useRef } from "react";

// Read CSS custom properties at runtime so we always use design tokens
function getCSSVar(name: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  return (
    getComputedStyle(document.documentElement).getPropertyValue(name).trim() ||
    fallback
  );
}

interface GasPpmGaugeProps {
  ppm: number;
  maxPpm?: number;
  size?: number;
}

export function GasPpmGauge({
  ppm,
  maxPpm = 1000,
  size = 220,
}: GasPpmGaugeProps) {
  // Resolve design token colors once per mount
  const colorsRef = useRef({
    safe: getCSSVar("--color-accent", "#22c55e"),
    warning: getCSSVar("--color-warning", "#d97706"),
    danger: getCSSVar("--color-destructive", "#ef4444"),
  });
  const { safe, warning, danger } = colorsRef.current;

  const clampedPpm = Math.max(0, Math.min(maxPpm, ppm));
  const percent = clampedPpm / maxPpm;

  // Arc geometry: 220° sweep, starts at 200° from 3 o'clock
  const startAngle = 200; // degrees
  const sweepAngle = 220; // degrees
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.38;
  const strokeWidth = size * 0.065;
  const innerR = size * 0.3;

  function polarToCartesian(angle: number, r: number) {
    const rad = ((angle - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function arcPath(startDeg: number, endDeg: number, r: number) {
    const s = polarToCartesian(startDeg, r);
    const e = polarToCartesian(endDeg, r);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
  }

  // Segments: 0-200ppm green, 200-500ppm yellow, 500-1000ppm red
  const segments = useMemo(() => {
    const seg0End = startAngle + sweepAngle * (200 / maxPpm);
    const seg1End = startAngle + sweepAngle * (500 / maxPpm);
    const seg2End = startAngle + sweepAngle;
    return [
      { from: startAngle, to: seg0End, color: safe, opacity: 0.5 },
      { from: seg0End, to: seg1End, color: warning, opacity: 0.5 },
      { from: seg1End, to: seg2End, color: danger, opacity: 0.5 },
    ];
  }, [maxPpm, safe, warning, danger]);

  // Active fill angle
  const fillEnd = startAngle + sweepAngle * percent;

  // Needle angle
  const needleAngle = startAngle + sweepAngle * percent;
  const needleTip = polarToCartesian(needleAngle, radius * 0.82);
  const needleBase1 = polarToCartesian(needleAngle - 4, innerR * 0.3);
  const needleBase2 = polarToCartesian(needleAngle + 4, innerR * 0.3);

  // Tick marks
  const ticks = [0, 100, 200, 300, 500, 600, 700, 900, 1000];

  // Color based on level — resolved from design tokens
  const statusColor =
    clampedPpm > 500 ? danger : clampedPpm > 200 ? warning : safe;

  // Active arc color transitions
  const activeFillColor =
    clampedPpm > 500 ? danger : clampedPpm > 200 ? warning : safe;

  return (
    <div className="gauge-container" data-ocid="gas-ppm-gauge">
      <svg
        width={size}
        height={size * 0.9}
        viewBox={`0 0 ${size} ${size * 0.9}`}
        role="img"
        aria-label={`Gas concentration: ${clampedPpm} PPM`}
      >
        <title>{`Gas concentration: ${clampedPpm} PPM`}</title>
        {/* Background ring */}
        <path
          d={arcPath(startAngle, startAngle + sweepAngle, radius)}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />

        {/* Colored segments (background) */}
        {segments.map((seg) => (
          <path
            key={`seg-${seg.from}`}
            d={arcPath(seg.from, seg.to, radius)}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeWidth * 0.8}
            strokeLinecap="butt"
            opacity={seg.opacity}
          />
        ))}

        {/* Active fill arc */}
        {percent > 0 && (
          <path
            d={arcPath(startAngle, fillEnd, radius)}
            fill="none"
            stroke={activeFillColor}
            strokeWidth={strokeWidth}
            strokeLinecap="butt"
            style={{ filter: `drop-shadow(0 0 6px ${activeFillColor})` }}
          />
        )}

        {/* Tick marks */}
        {ticks.map((val) => {
          const angle = startAngle + sweepAngle * (val / maxPpm);
          const inner = polarToCartesian(angle, radius - strokeWidth * 0.6);
          const outer = polarToCartesian(angle, radius + strokeWidth * 0.35);
          const label = polarToCartesian(angle, radius + strokeWidth * 0.9);
          const isKey = [0, 200, 500, 1000].includes(val);
          return (
            <g key={`tick-${val}`}>
              <line
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke={
                  isKey ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.25)"
                }
                strokeWidth={isKey ? 1.5 : 1}
              />
              {isKey && (
                <text
                  x={label.x}
                  y={label.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="rgba(255,255,255,0.55)"
                  fontSize={size * 0.056}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {val}
                </text>
              )}
            </g>
          );
        })}

        {/* Needle */}
        <polygon
          points={`${needleTip.x},${needleTip.y} ${needleBase1.x},${needleBase1.y} ${needleBase2.x},${needleBase2.y}`}
          fill="rgba(255,255,255,0.9)"
          style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.6))" }}
        />
        {/* Center hub */}
        <circle
          cx={cx}
          cy={cy}
          r={size * 0.045}
          fill="var(--color-card)"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth={1.5}
        />
        <circle cx={cx} cy={cy} r={size * 0.022} fill="rgba(255,255,255,0.7)" />

        {/* Center label */}
        <text
          x={cx}
          y={cy - size * 0.07}
          textAnchor="middle"
          fill="rgba(255,255,255,0.4)"
          fontSize={size * 0.055}
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="0.12em"
          fontWeight="600"
        >
          GAS
        </text>
        <text
          x={cx}
          y={cy - size * 0.01}
          textAnchor="middle"
          fill="rgba(255,255,255,0.4)"
          fontSize={size * 0.055}
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="0.1em"
          fontWeight="600"
        >
          CONC.
        </text>

        {/* PPM value */}
        <text
          x={cx}
          y={cy + size * 0.27}
          textAnchor="middle"
          fill={statusColor}
          fontSize={size * 0.13}
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          style={{ filter: `drop-shadow(0 0 8px ${statusColor})` }}
        >
          {clampedPpm}
        </text>
        <text
          x={cx}
          y={cy + size * 0.36}
          textAnchor="middle"
          fill="rgba(255,255,255,0.4)"
          fontSize={size * 0.058}
          fontFamily="Space Grotesk, sans-serif"
          letterSpacing="0.15em"
          fontWeight="600"
        >
          PPM
        </text>
      </svg>
    </div>
  );
}
