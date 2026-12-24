export interface AppProgress {
  stars: number;
  completedActivities: string[];
  completedGames: number[];
  visitedPages: number[];
  learnedWords: string[];
  childName: string;
  fontScale: number; // -1..3
}

export const DEFAULT_PROGRESS: AppProgress = {
  stars: 0,
  completedActivities: [],
  completedGames: [],
  visitedPages: [1],
  learnedWords: [],
  childName: '',
  fontScale: 0,
};

export function clampFontScale(scale: number): number {
  return Math.max(-1, Math.min(3, Math.round(scale)));
}

export function getBodyFontSizeClass(scale: number): string {
  const s = clampFontScale(scale);
  switch (s) {
    case -1:
      return 'text-[15px] leading-[1.7]';
    case 0:
      return 'text-[17px] leading-[1.75]';
    case 1:
      return 'text-[19px] leading-[1.78]';
    case 2:
      return 'text-[22px] leading-[1.8]';
    default:
      return 'text-[25px] leading-[1.82]';
  }
}

export function getArabicFontSizeClass(scale: number): string {
  const s = clampFontScale(scale);
  switch (s) {
    case -1:
      return 'text-[22px] md:text-[25px]';
    case 0:
      return 'text-[25px] md:text-[30px]';
    case 1:
      return 'text-[28px] md:text-[34px]';
    case 2:
      return 'text-[31px] md:text-[38px]';
    default:
      return 'text-[34px] md:text-[42px]';
  }
}

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Checks if a selected card ID matches the next expected step (1-based IDs: 1..6) */
export function checkStoryOrderStep(placedCount: number, pickedId: number): boolean {
  return pickedId === placedCount + 1;
}

/** Checks if a selected Dua block matches the next expected step (0-based: 0..4) */
export function checkDuaStep(placedCount: number, pickedStep: number): boolean {
  return pickedStep === placedCount;
}

/** Returns whether two memory cards form a matching pair */
export function isPairMatch(
  a: { pairId: number; index: number },
  b: { pairId: number; index: number }
): boolean {
  return a.index !== b.index && a.pairId === b.pairId;
}

/** Returns safe next lane index for Game 8 (lanes 0, 1, 2 safe; lane 3 is the no-go border tree lane) */
export const BORDER_SAFE_LANES = [0, 1, 2] as const;
export const BORDER_DANGER_LANE = 3;

export function moveLanternLane(currentLane: number, delta: -1 | 1, maxLane = 3): number {
  const next = currentLane + delta;
  if (next < 0) return 0;
  if (next > maxLane) return maxLane;
  return next;
}

export function awardStarOnce(
  progress: AppProgress,
  activityKey: string,
  amount = 1
): { next: AppProgress; awarded: boolean } {
  if (progress.completedActivities.includes(activityKey)) {
    return { next: progress, awarded: false };
  }
  return {
    awarded: true,
    next: {
      ...progress,
      stars: progress.stars + amount,
      completedActivities: [...progress.completedActivities, activityKey],
    },
  };
}

export function markGameCompleted(
  progress: AppProgress,
  gameId: number,
  starReward = 3
): { next: AppProgress; firstTime: boolean } {
  const already = progress.completedGames.includes(gameId);
  return {
    firstTime: !already,
    next: {
      ...progress,
      stars: progress.stars + (already ? 1 : starReward),
      completedGames: already ? progress.completedGames : [...progress.completedGames, gameId],
    },
  };
}

export function normalizeChildName(name: string): string {
  return name.replace(/\s+/g, ' ').trim().slice(0, 40);
}
