export default function HexBadge({ id, className = "h-16 w-16 shrink-0" }) {
  const claude = id === "claude-foundation";
  if (claude) {
    return (
      <img
        src="/claude-certified-developer.png"
        alt=""
        width="470"
        height="480"
        className={`${className} object-contain`}
      />
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={className}>
      <polygon
        points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
        fill={claude ? "#FFFFFF" : "#2F6A9B"}
        stroke={claude ? "#D97757" : "#F2C230"}
        strokeWidth="3"
      />
      <polygon
        points="32,11 50,21.5 50,42.5 32,53 14,42.5 14,21.5"
        fill={claude ? "#1F1F1F" : "#2F6A9B"}
        stroke={claude ? "#D97757" : "#FFFFFF"}
        strokeWidth="1"
      />
      <text x="32" y="36" textAnchor="middle" fontSize={claude ? 9 : 12} fontWeight="700" fill="#FFFFFF" fontFamily="Roboto, sans-serif">
        {claude ? "Claude" : "Py"}
      </text>
    </svg>
  );
}

