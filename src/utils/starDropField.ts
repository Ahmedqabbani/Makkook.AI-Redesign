export type StarKind = 'drop';

export interface StarParticle {
  id: number;
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  baseOpacity: number;
  twinklePhase: number;
  twinkleSpeed: number;
  tailLength: number;
  warmAccent: true;
  kind: StarKind;
}

export interface StarFieldOptions {
  seed?: number;
  dropCount?: number;
}

function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function computeStarOpacity(star: StarParticle, elapsedSeconds: number): number {
  const wave = 0.82 + 0.18 * Math.sin(elapsedSeconds * star.twinkleSpeed + star.twinklePhase);
  return Math.max(0.18, Math.min(0.9, star.baseOpacity * wave));
}

export function createStarDropField(
  width: number,
  height: number,
  options: StarFieldOptions = {},
): StarParticle[] {
  const safeWidth = Math.max(320, width);
  const safeHeight = Math.max(320, height);
  const rng = createRng(options.seed ?? 20261209);

  const areaScale = (safeWidth * safeHeight) / (1440 * 900);
  const dropCount =
    options.dropCount ?? Math.max(2, Math.min(4, Math.round(3 * areaScale)));

  const particles: StarParticle[] = [];

  for (let i = 0; i < dropCount; i++) {
    // Shallow diagonal trajectory: strong left-to-right glide, subtle top-to-bottom drop
    // so drops travel toward a higher line on the right instead of plunging steeply down
    const speedX = 165 + rng() * 75;
    const slope = 0.24 + rng() * 0.13;
    const speedY = speedX * slope;

    const bandX = ((i + 0.2 + rng() * 0.6) / dropCount) * safeWidth * 0.9;
    const bandY = (0.08 + rng() * 0.56) * safeHeight;

    particles.push({
      id: i,
      x: bandX,
      y: bandY,
      radius: 1.3 + rng() * 0.55,
      speedY,
      speedX,
      baseOpacity: 0.45 + rng() * 0.32,
      twinklePhase: rng() * Math.PI * 2,
      twinkleSpeed: 1.2 + rng() * 1.2,
      tailLength: 64 + rng() * 52,
      warmAccent: true,
      kind: 'drop',
    });
  }

  return particles;
}

export function stepStarDropField(
  particles: StarParticle[],
  width: number,
  height: number,
  dtSeconds: number,
): StarParticle[] {
  const safeWidth = Math.max(1, width);
  const safeHeight = Math.max(1, height);
  const clampedDt = Math.max(0, Math.min(0.1, dtSeconds));

  return particles.map((star) => {
    let nextX = star.x + star.speedX * clampedDt;
    let nextY = star.y + star.speedY * clampedDt;

    const exitedBottom = nextY - star.tailLength > safeHeight + 12;
    const exitedRight = nextX - star.tailLength > safeWidth + 12;

    if (exitedBottom || exitedRight) {
      const respawnAlongTopLeft = (star.id + Math.floor(nextX + nextY)) % 3 === 0;
      if (respawnAlongTopLeft) {
        nextY = -star.tailLength - 8;
        nextX = ((star.id * 163.7 + nextX * 0.25) % (safeWidth * 0.42));
      } else {
        nextX = -star.tailLength - 8;
        nextY = (0.05 + (((star.id * 0.31 + (nextY % 100) / 300) % 0.48))) * safeHeight;
      }
    }

    return {
      ...star,
      x: nextX,
      y: nextY,
    };
  });
}
