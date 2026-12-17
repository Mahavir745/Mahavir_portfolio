const GRADIENTS = {
  voice: "from-[#072E33] to-[#0F969C]",
  channels: "from-[#05161A] to-[#0C7075]",
  shield: "from-[#0C7075] to-[#6DA5C0]",
  creator: "from-[#0F969C] to-[#072E33]",
  widget: "from-[#294D61] to-[#0F969C]",
  mobile: "from-[#294D61] to-[#0C7075]",
  research: "from-[#05161A] to-[#294D61]",
  web: "from-[#6DA5C0] to-[#0C7075]",
  portfolio: "from-[#072E33] to-[#0F969C]",
};

const W = "#FFFFFF";

function Bars({ x = 0, y = 60, count = 9, gap = 9, max = 38, delay = 0.09, opacity = 0.9 }) {
  const heights = [0.5, 0.8, 0.6, 1, 0.7, 0.9, 0.55, 0.85, 0.45, 0.75, 0.65];
  return Array.from({ length: count }, (_, i) => {
    const h = max * heights[i % heights.length];
    return (
      <rect
        key={i}
        className="wave-bar"
        style={{ animationDelay: `${i * delay}s` }}
        x={x + i * gap}
        y={y - h / 2}
        width="4"
        height={h}
        rx="2"
        fill={W}
        opacity={opacity}
      />
    );
  });
}

function Window({ x, y, w, h, children }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={W} opacity="0.14" />
      <rect x={x} y={y} width={w} height={h} rx="8" fill="none" stroke={W} strokeOpacity="0.5" />
      <circle cx={x + 10} cy={y + 9} r="2.5" fill={W} opacity="0.7" />
      <circle cx={x + 19} cy={y + 9} r="2.5" fill={W} opacity="0.5" />
      <circle cx={x + 28} cy={y + 9} r="2.5" fill={W} opacity="0.35" />
      {children}
    </g>
  );
}

function Art({ variant }) {
  switch (variant) {
    case "voice":
      return (
        <>
          <rect x="30" y="16" width="86" height="26" rx="13" fill={W} opacity="0.2" />
          <rect x="44" y="26" width="46" height="5" rx="2.5" fill={W} opacity="0.7" />
          <rect x="244" y="74" width="86" height="26" rx="13" fill={W} opacity="0.2" />
          <rect x="258" y="84" width="54" height="5" rx="2.5" fill={W} opacity="0.7" />
          <Bars x={116} y={60} count={14} gap={9} max={46} />
        </>
      );
    case "channels":
      return (
        <>
          {[
            [60, 28, "WhatsApp"],
            [60, 76, "SMS"],
            [300, 52, "Voice"],
          ].map(([cx, cy, label]) => (
            <g key={label}>
              <line className="dash-flow" x1={cx} y1={cy + 8} x2="180" y2="60" stroke={W} strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" />
              <rect x={cx - 34} y={cy - 6} width="68" height="28" rx="14" fill={W} opacity="0.16" />
              <text x={cx} y={cy + 12} textAnchor="middle" fontSize="10" fontWeight="600" fill={W} fontFamily="Roboto, sans-serif">
                {label}
              </text>
            </g>
          ))}
          <circle className="ring-pulse" cx="180" cy="60" r="16" fill={W} opacity="0.3" />
          <circle cx="180" cy="60" r="19" fill={W} opacity="0.95" />
          <text x="180" y="65" textAnchor="middle" fontSize="13" fontWeight="700" fill="#072E33" fontFamily="Roboto, sans-serif">
            AI
          </text>
        </>
      );
    case "shield":
      return (
        <>
          <path d="M180 14 L214 27 V58 C214 80 198 94 180 102 C162 94 146 80 146 58 V27 Z" fill={W} opacity="0.95" />
          <path d="M164 58 L176 70 L198 46" fill="none" stroke="#0C7075" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {[28, 52, 76].map((y, i) => (
            <g key={y} opacity={0.65 - i * 0.12}>
              <rect x="40" y={y} width="76" height="12" rx="6" fill={W} opacity="0.25" />
              <circle cx="50" cy={y + 6} r="3" fill={W} />
              <rect x="244" y={y} width="76" height="12" rx="6" fill={W} opacity="0.25" />
              <circle cx="254" cy={y + 6} r="3" fill={W} />
            </g>
          ))}
        </>
      );
    case "creator":
      return (
        <>
          <Window x="40" y="14" w="200" h="92">
            {[34, 52, 70].map((y) => (
              <rect key={y} x="54" y={y} width="120" height="10" rx="5" fill={W} opacity="0.35" />
            ))}
            <rect x="54" y="88" width="48" height="10" rx="5" fill={W} opacity="0.85" />
          </Window>
          <circle className="ring-pulse" cx="290" cy="60" r="16" fill={W} opacity="0.35" />
          <circle cx="290" cy="60" r="20" fill={W} />
          <rect x="285" y="48" width="10" height="16" rx="5" fill="#0C7075" />
          <path d="M280 60 a10 10 0 0 0 20 0" fill="none" stroke="#0C7075" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "widget":
      return (
        <>
          <rect x="90" y="26" width="180" height="68" rx="14" fill={W} opacity="0.18" />
          <rect x="90" y="26" width="180" height="68" rx="14" fill="none" stroke={W} strokeOpacity="0.5" />
          <circle className="ring-pulse" cx="122" cy="60" r="12" fill={W} opacity="0.4" />
          <circle cx="122" cy="60" r="15" fill={W} />
          <rect x="118" y="52" width="8" height="12" rx="4" fill="#0F969C" />
          <Bars x={152} y={60} count={11} gap={10} max={34} delay={0.1} />
        </>
      );
    case "mobile":
      return (
        <>
          <g className="float-y">
            <rect x="148" y="8" width="64" height="104" rx="12" fill={W} opacity="0.2" />
            <rect x="148" y="8" width="64" height="104" rx="12" fill="none" stroke={W} strokeOpacity="0.7" strokeWidth="1.5" />
            <rect x="170" y="13" width="20" height="3" rx="1.5" fill={W} opacity="0.7" />
            <Bars x={158} y={62} count={6} gap={9} max={34} delay={0.12} />
            <rect x="162" y="92" width="36" height="8" rx="4" fill={W} opacity="0.8" />
          </g>
          <rect x="70" y="30" width="56" height="20" rx="10" fill={W} opacity="0.18" />
          <rect x="236" y="68" width="56" height="20" rx="10" fill={W} opacity="0.18" />
        </>
      );
    case "research":
      return (
        <>
          {[
            ["OpenAI", 150, 24],
            ["Gemini", 190, 52],
            ["Sarvam", 120, 80],
          ].map(([label, len, y]) => (
            <g key={label}>
              <text x="60" y={y + 9} fontSize="10" fontWeight="600" fill={W} fontFamily="Roboto, sans-serif" opacity="0.9">
                {label}
              </text>
              <rect x="112" y={y} width="190" height="12" rx="6" fill={W} opacity="0.15" />
              <rect x="112" y={y} width={len} height="12" rx="6" fill={W} opacity="0.85" />
            </g>
          ))}
        </>
      );
    case "web":
      return (
        <Window x="50" y="12" w="260" h="96">
          <rect x="64" y="30" width="232" height="22" rx="4" fill={W} opacity="0.3" />
          {[64, 128, 192].map((x) => (
            <rect key={x} x={x} y="60" width="56" height="36" rx="4" fill={W} opacity="0.2" />
          ))}
          <rect x="64" y="38" width="90" height="6" rx="3" fill={W} opacity="0.85" />
        </Window>
      );
    default:
      return (
        <Window x="50" y="12" w="260" h="96">
          <circle cx="86" cy="62" r="16" fill={W} opacity="0.9" />
          <rect x="112" y="48" width="110" height="8" rx="4" fill={W} opacity="0.9" />
          <rect x="112" y="64" width="150" height="6" rx="3" fill={W} opacity="0.45" />
          <rect x="112" y="76" width="120" height="6" rx="3" fill={W} opacity="0.45" />
          <rect x="64" y="90" width="48" height="10" rx="5" fill={W} opacity="0.6" />
        </Window>
      );
  }
}

export default function ProjectCover({ variant, className = "h-28" }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-gradient-to-br ${GRADIENTS[variant] || GRADIENTS.portfolio} ${className}`}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      <svg viewBox="0 0 360 120" preserveAspectRatio="xMidYMid slice" className="relative h-full w-full">
        <Art variant={variant} />
      </svg>
    </div>
  );
}
