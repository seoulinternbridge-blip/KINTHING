type IconProps = { size?: number; className?: string; stroke?: string };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function PinIcon({ size = 24, className, stroke = "currentColor" }: IconProps) {
  return (
    <svg {...base(size)} stroke={stroke} className={className}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function SparkIcon({ size = 24, className, stroke = "currentColor" }: IconProps) {
  return (
    <svg {...base(size)} stroke={stroke} className={className}>
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </svg>
  );
}

export function BulbIcon({ size = 24, className, stroke = "currentColor" }: IconProps) {
  return (
    <svg {...base(size)} stroke={stroke} className={className}>
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
    </svg>
  );
}

export function PeopleIcon({ size = 24, className, stroke = "currentColor" }: IconProps) {
  return (
    <svg {...base(size)} stroke={stroke} className={className}>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14.5 14.3c3.2-.6 6.5 1.6 6.5 5.7" />
    </svg>
  );
}

export function HouseIcon({ size = 24, className, stroke = "currentColor" }: IconProps) {
  return (
    <svg {...base(size)} stroke={stroke} className={className}>
      <path d="M4 21V10l8-6 8 6v11" />
      <path d="M9 21v-6h6v6M3 21h18" />
    </svg>
  );
}

export function HeartIcon({ size = 20, filled = false }: { size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "#6a2bc2" : "none"} stroke="#6a2bc2" strokeWidth={2} strokeLinejoin="round" aria-hidden>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  );
}

export function ArrowIcon({ size = 20, stroke = "currentColor" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
