import type { Body } from "@/lib/data";

const BACKGROUNDS = [
  ["#e0e7ff", "#f8fafc"],
  ["#dbeafe", "#f1f5f9"],
  ["#fef3c7", "#f8fafc"],
  ["#dcfce7", "#f8fafc"],
  ["#f3e8ff", "#f8fafc"],
];

/**
 * Placeholder car illustration (no real photos in the demo).
 * Colour follows the listing, the silhouette follows the body type.
 */
export default function CarImage({
  color,
  body,
  variant = 0,
  label,
  className = "",
}: {
  color: string;
  body: Body;
  variant?: number;
  label?: string;
  className?: string;
}) {
  const tall = body === "SUV" || body === "enoprostorec";
  const roof = tall ? 44 : 58;
  const belt = tall ? 92 : 98;
  const rear = body === "karavan" || tall ? 318 : body === "kombilimuzina" ? 305 : 290;
  const [bgA, bgB] = BACKGROUNDS[variant % BACKGROUNDS.length];
  const light = color.toLowerCase() === "#f1f5f9";
  const gid = `g-${color.replace("#", "")}-${variant}`;
  const flip = variant % 2 === 1;

  return (
    <svg
      viewBox="0 0 400 220"
      role="img"
      aria-label={label ?? "Ilustracija vozila"}
      className={`block h-full w-full ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${gid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={bgA} />
          <stop offset="1" stopColor={bgB} />
        </linearGradient>
        <linearGradient id={`${gid}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0.85} />
          <stop offset="0.55" stopColor={color} />
          <stop offset="1" stopColor="#000" stopOpacity={0.35} />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#${gid}-bg)`} />
      <ellipse cx="200" cy="178" rx="175" ry="10" fill="#0f172a" opacity="0.12" />
      <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
        <path
          d={`M28 150 L28 ${belt + 22} Q30 ${belt + 6} 58 ${belt + 2} L118 ${belt - 4}
              Q150 ${roof + 4} 192 ${roof} L${rear - 50} ${roof}
              Q${rear - 18} ${roof + 2} ${rear} ${belt - 6} L360 ${belt + 2}
              Q378 ${belt + 6} 378 ${belt + 26} L378 150 Z`}
          fill={`url(#${gid}-body)`}
          stroke={light ? "#94a3b8" : "none"}
          strokeWidth="1.5"
        />
        <path
          d={`M134 ${belt - 6} Q160 ${roof + 10} 194 ${roof + 8} L238 ${roof + 8} L238 ${belt - 6} Z`}
          fill="#1e293b"
          opacity="0.82"
        />
        <path
          d={`M246 ${roof + 8} L${rear - 52} ${roof + 8} Q${rear - 26} ${roof + 10} ${rear - 10} ${belt - 6} L246 ${belt - 6} Z`}
          fill="#1e293b"
          opacity="0.82"
        />
        <rect x="350" y={belt + 12} width="22" height="8" rx="3" fill="#fde68a" />
        <rect x="30" y={belt + 14} width="14" height="8" rx="3" fill="#ef4444" opacity="0.9" />
        <line x1="60" y1={belt + 30} x2="350" y2={belt + 30} stroke="#000" strokeOpacity="0.15" strokeWidth="2" />
        {[100, 300].map((x) => (
          <g key={x}>
            <circle cx={x} cy="150" r="28" fill="#0f172a" />
            <circle cx={x} cy="150" r="16" fill="#cbd5e1" />
            <circle cx={x} cy="150" r="5" fill="#64748b" />
          </g>
        ))}
      </g>
    </svg>
  );
}
