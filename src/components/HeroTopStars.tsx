interface WhiteStar {
  id: number;
  cx: number;
  cy: number;
  r: number;
  opacity: number;
}

// Sparse, crisp pinpoint white stars positioned in the upper half of hero sections (no glow/sparkles)
const HERO_WHITE_STARS: WhiteStar[] = [
  { id: 1, cx: 88, cy: 46, r: 1.0, opacity: 0.45 },
  { id: 2, cx: 164, cy: 118, r: 1.15, opacity: 0.55 },
  { id: 3, cx: 238, cy: 62, r: 0.85, opacity: 0.36 },
  { id: 4, cx: 312, cy: 168, r: 0.95, opacity: 0.3 },
  { id: 5, cx: 396, cy: 38, r: 1.05, opacity: 0.48 },
  { id: 6, cx: 468, cy: 96, r: 0.85, opacity: 0.34 },
  { id: 7, cx: 554, cy: 52, r: 1.0, opacity: 0.4 },
  { id: 8, cx: 642, cy: 28, r: 1.1, opacity: 0.5 },
  { id: 9, cx: 748, cy: 44, r: 0.9, opacity: 0.38 },
  { id: 10, cx: 836, cy: 32, r: 1.05, opacity: 0.46 },
  { id: 11, cx: 928, cy: 64, r: 0.85, opacity: 0.34 },
  { id: 12, cx: 1014, cy: 42, r: 1.15, opacity: 0.52 },
  { id: 13, cx: 1098, cy: 104, r: 0.95, opacity: 0.4 },
  { id: 14, cx: 1182, cy: 56, r: 1.05, opacity: 0.48 },
  { id: 15, cx: 1264, cy: 148, r: 1.1, opacity: 0.52 },
  { id: 16, cx: 1348, cy: 76, r: 0.95, opacity: 0.42 },
  { id: 17, cx: 124, cy: 214, r: 0.85, opacity: 0.24 },
  { id: 18, cx: 274, cy: 242, r: 0.95, opacity: 0.2 },
  { id: 19, cx: 1152, cy: 226, r: 0.9, opacity: 0.22 },
  { id: 20, cx: 1372, cy: 196, r: 0.9, opacity: 0.25 },
];

export function HeroTopStars() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[52%] max-h-[380px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.65)_60%,transparent_100%)]"
    >
      <svg
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="h-full w-full select-none"
      >
        {HERO_WHITE_STARS.map((star) => (
          <circle
            key={star.id}
            cx={star.cx}
            cy={star.cy}
            r={star.r}
            fill="#FFFFFF"
            opacity={star.opacity}
          />
        ))}
      </svg>
    </div>
  );
}
