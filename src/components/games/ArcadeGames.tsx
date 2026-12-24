import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play, RotateCcw, Shield, Sparkles, Star } from 'lucide-react';
import { shieldDistractions } from '../../data/storyData';
import { celebrate, celebrateVictory, playChime, playSoftTryAgain } from '../../utils/feedback';
import { BORDER_DANGER_LANE, moveLanternLane } from '../../utils/gameLogic';

interface ArcadeGameProps {
  onComplete: (gameId: number, stars?: number) => void;
  onBack: () => void;
}

/* ============================================================
 * GAME 5: Shield of Good Choices
 * Tap falling bad-habit bubbles to turn them good — 8 to win!
 * ============================================================ */
interface Bubble {
  id: number;
  bad: string;
  good: string;
  xPct: number; // 14..86%
  yPct: number; // 0..100%
  speed: number; // % per second
  converted: boolean;
  fade: number;
}

export function GameShieldOfChoices({ onComplete, onBack }: ArcadeGameProps) {
  const TARGET = 8;
  const [phase, setPhase] = useState<'ready' | 'playing' | 'won'>('ready');
  const [turnedGood, setTurnedGood] = useState(0);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const nextIdRef = useRef(1);
  const spawnTimerRef = useRef(0);
  const lastTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const turnedRef = useRef(0);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const spawnBubble = useCallback(() => {
    const item = shieldDistractions[Math.floor(Math.random() * shieldDistractions.length)];
    const id = nextIdRef.current++;
    const xPct = 16 + Math.random() * 68;
    const speed = 13 + Math.random() * 7; // Gentle child-friendly pace
    setBubbles((prev) => {
      if (prev.length >= 6) return prev;
      return [...prev, { id, bad: item.bad, good: item.good, xPct, yPct: -6, speed, converted: false, fade: 1 }];
    });
  }, []);

  const startGame = () => {
    stopLoop();
    turnedRef.current = 0;
    setTurnedGood(0);
    setBubbles([]);
    spawnTimerRef.current = 0.2;
    lastTimeRef.current = performance.now();
    setPhase('playing');
    // Seed 2 bubbles immediately so the screen is lively right away
    spawnBubble();
  };

  useEffect(() => {
    if (phase !== 'playing') return;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      spawnTimerRef.current -= dt;
      if (spawnTimerRef.current <= 0) {
        spawnBubble();
        spawnTimerRef.current = 1.45;
      }

      setBubbles((prev) =>
        prev
          .map((b) =>
            b.converted
              ? { ...b, yPct: b.yPct - 18 * dt, fade: b.fade - dt * 1.45 }
              : { ...b, yPct: b.yPct + b.speed * dt }
          )
          .filter((b) => (b.converted ? b.fade > 0 : b.yPct < 108))
      );

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return stopLoop;
  }, [phase, spawnBubble, stopLoop]);

  const handlePop = (id: number) => {
    if (phase !== 'playing') return;
    let newlyConverted = false;
    setBubbles((prev) =>
      prev.map((b) => {
        if (b.id === id && !b.converted) {
          newlyConverted = true;
          return { ...b, converted: true };
        }
        return b;
      })
    );
    if (newlyConverted) {
      turnedRef.current += 1;
      setTurnedGood(turnedRef.current);
      if (turnedRef.current >= TARGET) {
        stopLoop();
        setPhase('won');
        celebrateVictory();
        onComplete(5, 3);
      } else {
        celebrate();
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold tabular-nums">
        <span className="text-[#4A635B]">Tap falling bad-habit bubbles to turn them good!</span>
        <span className="inline-flex items-center gap-1.5 text-[#0F6B50]">
          <Shield className="h-4 w-4" aria-hidden="true" />
          {turnedGood} / {TARGET} turned good
        </span>
      </div>

      {/* Playfield */}
      <div
        data-testid="shield-playfield"
        className="relative h-[400px] w-full overflow-hidden rounded-3xl border border-[#C9DBD3] bg-gradient-to-b from-[#E7F3EE] via-[#F4F9F6] to-[#DDECE5] select-none sm:h-[440px]"
      >
        {phase === 'ready' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <Shield className="h-14 w-14 text-[#0F6B50]" aria-hidden="true" />
            <h3 className="font-display mt-4 text-2xl font-semibold text-[#152A23]">
              Shield of Good Choices
            </h3>
            <p className="mt-2 max-w-sm text-sm text-[#4A635B]">
              Tap the falling bad-habit bubbles to turn them into good choices. Turn 8 bubbles good to win!
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-6 inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-[#0F6B50] px-7 py-3 text-base font-semibold text-white hover:bg-[#0B533E]"
            >
              <Play className="h-5 w-5" aria-hidden="true" />
              <span>Start Game</span>
            </button>
          </div>
        )}

        {phase === 'won' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFFBF0]/95 p-6 text-center">
            <Star className="h-14 w-14 fill-[#F2B84B] text-[#C4841D]" aria-hidden="true" />
            <h3 className="font-display mt-4 text-2xl font-semibold text-[#152A23] sm:text-3xl">
              Shield Strong! 8 / 8 Turned Good!
            </h3>
            <p className="mt-2 max-w-sm text-sm text-[#4F4733]">
              MashaAllah! You turned every bad habit into a kind, good choice.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={startGame}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#0F6B50] px-6 py-3 text-base font-semibold text-white hover:bg-[#0B533E]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Play Again</span>
              </button>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex min-h-[50px] items-center rounded-xl border border-[#D5E2DC] bg-white px-6 py-3 text-base font-semibold text-[#152A23]"
              >
                All Games
              </button>
            </div>
          </div>
        )}

        {phase === 'playing' &&
          bubbles.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handlePop(b.id)}
              style={{
                left: `${b.xPct}%`,
                top: `${b.yPct}%`,
                opacity: b.fade,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute flex min-h-[60px] min-w-[126px] items-center justify-center rounded-full border-2 px-4 py-2 text-center text-sm font-bold shadow-sm transition-colors ${
                b.converted
                  ? 'border-[#C4841D] bg-[#FCF3DC] text-[#0F523D]'
                  : 'border-[#B9414C] bg-[#FCEEEF] text-[#8C2832] hover:scale-105'
              }`}
            >
              {b.converted ? (
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <Sparkles className="h-4 w-4 text-[#C4841D]" aria-hidden="true" />
                  {b.good}
                </span>
              ) : (
                <span className="whitespace-nowrap">{b.bad}</span>
              )}
            </button>
          ))}
      </div>
    </div>
  );
}

/* ============================================================
 * GAME 8: Stay Off the Border
 * Move lantern between 3 safe lanes (0, 1, 2), avoid clouds &
 * the no-go lane (3) by the tree. Catch 8 stars to win!
 * ============================================================ */
interface FallingItem {
  id: number;
  lane: number; // 0..3
  yPct: number; // 0..100
  kind: 'star' | 'cloud';
}

export function GameStayOffBorder({ onComplete, onBack }: ArcadeGameProps) {
  const TARGET_STARS = 8;
  const [phase, setPhase] = useState<'ready' | 'playing' | 'won'>('ready');
  const [lane, setLane] = useState(1);
  const [stars, setStars] = useState(0);
  const [items, setItems] = useState<FallingItem[]>([]);
  const [statusMsg, setStatusMsg] = useState('Catch 8 golden stars in the 3 safe lanes!');

  const laneRef = useRef(1);
  const starsRef = useRef(0);
  const itemsRef = useRef<FallingItem[]>([]);
  const nextIdRef = useRef(1);
  const spawnRef = useRef(0);
  const lastTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  laneRef.current = lane;

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const moveLane = useCallback((delta: -1 | 1) => {
    setLane((prev) => {
      const next = moveLanternLane(prev, delta, 3);
      if (next === BORDER_DANGER_LANE) {
        playSoftTryAgain();
        setStatusMsg('Watch out! That is the no-go lane beside the tree — step back!');
      } else if (next !== prev) {
        playChime();
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        moveLane(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        moveLane(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, moveLane]);

  const startGame = () => {
    stopLoop();
    starsRef.current = 0;
    itemsRef.current = [];
    setLane(1);
    setStars(0);
    setItems([]);
    setStatusMsg('Catch 8 golden stars in the 3 safe lanes!');
    spawnRef.current = 0.25;
    lastTimeRef.current = performance.now();
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing') return;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      spawnRef.current -= dt;
      if (spawnRef.current <= 0) {
        const isStar = Math.random() < 0.68;
        const spawnLane = Math.floor(Math.random() * 3); // Safe lanes 0, 1, 2
        itemsRef.current.push({
          id: nextIdRef.current++,
          lane: spawnLane,
          yPct: -5,
          kind: isStar ? 'star' : 'cloud',
        });
        spawnRef.current = 0.92;
      }

      const nextList: FallingItem[] = [];
      let caught = false;
      let hitCloud = false;

      for (const item of itemsRef.current) {
        const ny = item.yPct + 29 * dt;
        // Collision zone near lantern at bottom (yPct 78..93)
        if (ny >= 78 && ny <= 92 && item.lane === laneRef.current) {
          if (item.kind === 'star') {
            caught = true;
            continue;
          } else {
            hitCloud = true;
            continue;
          }
        }
        if (ny < 105) {
          nextList.push({ ...item, yPct: ny });
        }
      }

      itemsRef.current = nextList;
      setItems([...nextList]);

      if (caught) {
        starsRef.current += 1;
        setStars(starsRef.current);
        if (starsRef.current >= TARGET_STARS) {
          stopLoop();
          setPhase('won');
          celebrateVictory();
          onComplete(8, 3);
          return;
        }
        celebrate();
        setStatusMsg(`Caught a star! ${TARGET_STARS - starsRef.current} more to go.`);
      } else if (hitCloud) {
        playSoftTryAgain();
        setStatusMsg('Oops, a storm cloud! Dodge clouds and stay in safe lanes.');
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return stopLoop;
  }, [phase, onComplete, stopLoop]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
        <span className="text-[#4A635B]">{statusMsg}</span>
        <span className="inline-flex items-center gap-1.5 text-[#8A5A0F] tabular-nums">
          <Star className="h-4 w-4 fill-[#F2B84B] text-[#C4841D]" aria-hidden="true" />
          {stars} / {TARGET_STARS} stars
        </span>
      </div>

      {/* 4-lane playfield: 3 safe lanes + 1 no-go border lane by the tree */}
      <div
        data-testid="border-playfield"
        className="relative h-[380px] w-full overflow-hidden rounded-3xl border border-[#C9DBD3] bg-[#F2F7F4] sm:h-[420px]"
      >
        <div className="grid h-full grid-cols-4">
          {[0, 1, 2, 3].map((lIdx) => {
            const isDanger = lIdx === BORDER_DANGER_LANE;
            return (
              <button
                key={lIdx}
                type="button"
                aria-label={isDanger ? 'No-go lane by the tree' : `Move lantern to safe lane ${lIdx + 1}`}
                onClick={() => {
                  if (phase !== 'playing') return;
                  setLane(lIdx);
                  if (isDanger) {
                    playSoftTryAgain();
                    setStatusMsg('Stay off the border! That is the no-go lane by the tree.');
                  }
                }}
                className={`relative h-full border-r last:border-r-0 ${
                  isDanger
                    ? 'border-[#E6B8BD] bg-[#FCEEEF]/90'
                    : 'border-[#DCE6E1] bg-gradient-to-b from-[#EAF4F0] to-[#F7FAF8]'
                }`}
              >
                <span
                  className={`absolute top-2.5 inset-x-1 text-[10px] font-bold uppercase tracking-wide ${
                    isDanger ? 'text-[#8C2832]' : 'text-[#4A7566]'
                  }`}
                >
                  {isDanger ? 'No-go Tree' : `Safe ${lIdx + 1}`}
                </span>
                {isDanger && (
                  <span aria-hidden="true" className="absolute right-1/2 top-1/2 -translate-y-1/2 translate-x-1/2 text-4xl opacity-65">
                    🌳
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Falling stars & clouds */}
        {phase === 'playing' &&
          items.map((item) => (
            <span
              key={item.id}
              aria-hidden="true"
              style={{
                left: `${(item.lane + 0.5) * 25}%`,
                top: `${item.yPct}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute text-3xl drop-shadow-sm"
            >
              {item.kind === 'star' ? '⭐' : '☁️'}
            </span>
          ))}

        {/* Player Brass Lantern */}
        {phase === 'playing' && (
          <div
            data-testid="player-lantern"
            style={{
              left: `${(lane + 0.5) * 25}%`,
              transform: 'translateX(-50%)',
            }}
            className="pointer-events-none absolute bottom-5 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#C4841D] bg-[#FFF8E4] text-3xl shadow-md transition-[left] duration-150"
          >
            🏮
          </div>
        )}

        {/* Ready overlay */}
        {phase === 'ready' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F5F8F6]/92 p-6 text-center">
            <span className="text-5xl" aria-hidden="true">🏮</span>
            <h3 className="font-display mt-3 text-2xl font-semibold text-[#152A23]">
              Stay Off the Border
            </h3>
            <p className="mt-2 max-w-sm text-sm text-[#4A635B]">
              Move the lantern between the 3 safe lanes to catch 8 golden stars! Avoid storm clouds and the no-go lane by the tree.
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-6 inline-flex min-h-[54px] items-center gap-2 rounded-2xl bg-[#0F6B50] px-7 py-3 text-base font-semibold text-white hover:bg-[#0B533E]"
            >
              <Play className="h-5 w-5" aria-hidden="true" />
              <span>Start Game</span>
            </button>
          </div>
        )}

        {/* Victory overlay */}
        {phase === 'won' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFFBF0]/95 p-6 text-center">
            <Star className="h-14 w-14 fill-[#F2B84B] text-[#C4841D]" aria-hidden="true" />
            <h3 className="font-display mt-3 text-2xl font-semibold text-[#152A23] sm:text-3xl">
              8 Stars Caught Safely!
            </h3>
            <p className="mt-2 max-w-sm text-sm text-[#4F4733]">
              MashaAllah! You stayed away from the border tree and caught all 8 stars.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={startGame}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#0F6B50] px-6 py-3 text-base font-semibold text-white hover:bg-[#0B533E]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Play Again</span>
              </button>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex min-h-[50px] items-center rounded-xl border border-[#D5E2DC] bg-white px-6 py-3 text-base font-semibold text-[#152A23]"
              >
                All Games
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Big Left / Right Tap Buttons for phones & tablets */}
      {phase === 'playing' && (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => moveLane(-1)}
            disabled={lane === 0}
            className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border border-[#D5E2DC] bg-white text-base font-semibold text-[#152A23] hover:border-[#0F6B50] disabled:opacity-40"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span>Move Left</span>
          </button>
          <button
            type="button"
            onClick={() => moveLane(1)}
            disabled={lane === 3}
            className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border border-[#D5E2DC] bg-white text-base font-semibold text-[#152A23] hover:border-[#0F6B50] disabled:opacity-40"
          >
            <span>Move Right</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
