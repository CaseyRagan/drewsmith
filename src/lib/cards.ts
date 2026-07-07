export const HERO_ROW_Y = 522;
export const CARD_SIZE = 220;

export const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const hoverEase: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

export interface FanSlot {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  z: number;
}

// Section 1 fan layout — x relative to viewport center, y relative to HERO_ROW_Y
export const FAN_SLOTS: FanSlot[] = [
  { x: -480, y: 18, rotate: -18, scale: 0.88, z: 1 },
  { x: -310, y: 6, rotate: -10, scale: 0.92, z: 2 },
  { x: -155, y: -2, rotate: -4, scale: 0.96, z: 3 },
  { x: 0, y: -8, rotate: 0, scale: 1, z: 4 },
  { x: 160, y: -2, rotate: 5, scale: 0.96, z: 3 },
  { x: 320, y: 6, rotate: 12, scale: 0.92, z: 2 },
  { x: 480, y: 18, rotate: 20, scale: 0.88, z: 1 },
];

// Section 2 diagonal ladder, upper-left to lower-right
export const CASCADE = Array.from({ length: 7 }, (_, i) => ({
  top: 300 + i * 70,
  left: 20 + i * 150,
  rotate: -3 + i * 3,
  z: 7 - i,
}));

export const CARD_IMAGES = [
  { src: "/card-1.png", alt: "Harvest Skies — original oil by Drew Smith" },
  { src: "/card-2.png", alt: "Hushed Riverbed — original oil by Drew Smith" },
  { src: "/card-3.png", alt: "Alpenglow on the River — original oil by Drew Smith" },
  { src: "/card-4.png", alt: "Winter's Breath — original oil by Drew Smith" },
  { src: "/card-5.png", alt: "Copper and Cobalt — original oil by Drew Smith" },
  { src: "/card-6.png", alt: "Frost and Gold — original oil by Drew Smith" },
  { src: "/card-7.png", alt: "Cold Evening Light — original oil by Drew Smith" },
];

// Intro choreography timing
export const INTRO_DELAY = 0.8;
export const INTRO_DURATION = 0.72; // rise from below center to viewport center
export const TRAVEL_TO_RIGHT_DURATION = 0.6; // fly to slot 6 (rightmost)
export const SWEEP_LEFT_DURATION = 1.6; // sweep across to slot 0 (leftmost)
export const TOTAL_DURATION =
  INTRO_DURATION + TRAVEL_TO_RIGHT_DURATION + SWEEP_LEFT_DURATION;
export const SWEEP_START = INTRO_DELAY + INTRO_DURATION + TRAVEL_TO_RIGHT_DURATION;

/**
 * Invert a cubic-bezier easing curve: given an output progress value (0..1),
 * return the input time fraction that produces it. Sampled numerically.
 */
export function getTimeForProgress(
  progress: number,
  [x1, y1, x2, y2]: [number, number, number, number]
): number {
  const bez = (t: number, a: number, b: number) =>
    3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  let bestT = 0;
  let bestDist = Infinity;
  for (let i = 0; i <= 400; i++) {
    const t = i / 400;
    const d = Math.abs(bez(t, y1, y2) - progress);
    if (d < bestDist) {
      bestDist = d;
      bestT = t;
    }
  }
  return bez(bestT, x1, x2);
}

/** Reveal delay for fan slot i (1..6) while the lead card sweeps right-to-left. */
export function revealDelayForSlot(i: number): number {
  const progress =
    (FAN_SLOTS[i].x - FAN_SLOTS[6].x) / (FAN_SLOTS[0].x - FAN_SLOTS[6].x);
  const revealTime = getTimeForProgress(progress, smoothEase);
  return SWEEP_START + revealTime * SWEEP_LEFT_DURATION;
}

export const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);
