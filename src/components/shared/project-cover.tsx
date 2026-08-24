const GRADIENTS: Record<string, [string, string, string]> = {
  "aurora-violet": ["#af52de", "#0071e3", "#f5f5f7"],
  "aurora-blue": ["#0071e3", "#34c759", "#f5f5f7"],
  "aurora-indigo": ["#5856d6", "#0071e3", "#f5f5f7"],
  "aurora-teal": ["#34c759", "#0071e3", "#f5f5f7"],
  "aurora-amber": ["#ff9500", "#af52de", "#f5f5f7"],
  "aurora-rose": ["#ff375f", "#0071e3", "#f5f5f7"],
};

function hashString(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function ProjectCover({
  variant,
  seed = "",
  className = "",
}: {
  variant: string;
  seed?: string;
  className?: string;
}) {
  const colors = GRADIENTS[variant] ?? GRADIENTS["aurora-violet"];
  const hash = hashString(seed || variant);
  const gradId = `grad-${variant}-${hash}`;
  const cx = 20 + (hash % 60);
  const cy = 10 + ((hash >> 3) % 40);

  return (
    <svg
      viewBox="0 0 400 240"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Project cover artwork"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors[2]} />
          <stop offset="100%" stopColor={colors[2]} />
        </linearGradient>
        <radialGradient id={`${gradId}-a`} cx={`${cx}%`} cy={`${cy}%`} r="70%">
          <stop offset="0%" stopColor={colors[0]} stopOpacity="0.35" />
          <stop offset="100%" stopColor={colors[0]} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${gradId}-b`} cx={`${100 - cx}%`} cy={`${100 - cy}%`} r="70%">
          <stop offset="0%" stopColor={colors[1]} stopOpacity="0.3" />
          <stop offset="100%" stopColor={colors[1]} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${gradId})`} />
      <rect width="400" height="240" fill={`url(#${gradId}-a)`} />
      <rect width="400" height="240" fill={`url(#${gradId}-b)`} />
      <g opacity="0.08" stroke="black" strokeWidth="1">
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={i} x1={i * 70} y1="0" x2={i * 70} y2="240" />
        ))}
      </g>
    </svg>
  );
}
