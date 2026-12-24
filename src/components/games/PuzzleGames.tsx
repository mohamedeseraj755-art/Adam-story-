import { useMemo, useState } from 'react';
import { Check, Lightbulb, RotateCcw, Sparkles, Star } from 'lucide-react';
import {
  conveyorCards,
  duaBlocksMaster,
  humilityPairsMaster,
  khalifahCards,
  memoryPairsMaster,
  orderItemsMaster,
  quizQuestions,
  speakerRounds,
} from '../../data/storyData';
import { celebrate, celebrateVictory, playChime, playFlip, playSoftTryAgain } from '../../utils/feedback';
import { checkDuaStep, checkStoryOrderStep, isPairMatch, shuffleArray } from '../../utils/gameLogic';

interface GameProps {
  onComplete: (gameId: number, stars?: number) => void;
  onBack: () => void;
}

function VictoryCard({
  title,
  message,
  onPlayAgain,
  onBack,
}: {
  title: string;
  message: string;
  onPlayAgain: () => void;
  onBack: () => void;
}) {
  return (
    <div className="rounded-3xl border-2 border-[#C4841D] bg-[#FFFBF0] p-7 text-center sm:p-10">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FCF3DC] text-[#C4841D]">
        <Star className="h-9 w-9 fill-[#F2B84B]" aria-hidden="true" />
      </div>
      <h3 className="font-display mt-4 text-2xl font-semibold text-[#152A23] sm:text-3xl">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-[16px] text-[#4F4733]">{message}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onPlayAgain}
          className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#0F6B50] px-6 py-3 text-base font-semibold text-white hover:bg-[#0B533E]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Play Again</span>
        </button>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[50px] items-center rounded-xl border border-[#D5E2DC] bg-white px-6 py-3 text-base font-semibold text-[#152A23] hover:border-[#0F6B50]"
        >
          All Games
        </button>
      </div>
    </div>
  );
}

/* ============================================================
 * GAME 1: Story Order (tap 6 cards in order)
 * ============================================================ */
export function GameStoryOrder({ onComplete, onBack }: GameProps) {
  const [pool, setPool] = useState(() => shuffleArray(orderItemsMaster));
  const [placed, setPlaced] = useState<number[]>([]);
  const [feedback, setFeedback] = useState('');
  const [shakeId, setShakeId] = useState<number | null>(null);

  const reset = () => {
    setPool(shuffleArray(orderItemsMaster));
    setPlaced([]);
    setFeedback('');
  };

  const handleTap = (id: number) => {
    if (placed.includes(id)) return;
    if (checkStoryOrderStep(placed.length, id)) {
      const next = [...placed, id];
      setPlaced(next);
      setFeedback('Great! That comes next.');
      if (next.length === orderItemsMaster.length) {
        celebrateVictory();
        onComplete(1, 3);
      } else {
        playChime();
      }
    } else {
      playSoftTryAgain();
      setShakeId(id);
      setFeedback(`Try finding step ${placed.length + 1} next!`);
      setTimeout(() => setShakeId(null), 380);
    }
  };

  if (placed.length === orderItemsMaster.length) {
    return (
      <VictoryCard
        title="Story Order Complete!"
        message="MashaAllah! You put all 6 parts of Prophet Adam's (AS) story in the right order."
        onPlayAgain={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[15px] text-[#4A635B]">
          Tap the 6 story cards in order from <strong>1</strong> to <strong>6</strong>.
        </p>
        <span className="text-sm font-semibold text-[#0F6B50] tabular-nums">{placed.length} / 6 placed</span>
      </div>

      {/* Placed timeline strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {[1, 2, 3, 4, 5, 6].map((slot) => {
          const placedId = placed[slot - 1];
          const item = orderItemsMaster.find((x) => x.id === placedId);
          return (
            <div
              key={slot}
              className={`flex min-h-[76px] flex-col items-center justify-center rounded-xl border p-2 text-center ${
                item
                  ? 'border-[#0F6B50] bg-[#ECF3EF] text-[#0F523D]'
                  : 'border-dashed border-[#C4D4CD] bg-white text-[#7B9289]'
              }`}
            >
              {item ? (
                <>
                  <span className="text-xl" aria-hidden="true">{item.emoji}</span>
                  <span className="mt-0.5 text-[11px] font-semibold leading-tight">{slot}. {item.title}</span>
                </>
              ) : (
                <span className="text-xs font-semibold tabular-nums">Step {slot}</span>
              )}
            </div>
          );
        })}
      </div>

      {feedback && (
        <p className="text-sm font-semibold text-[#0F6B50]">{feedback}</p>
      )}

      {/* Tappable cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pool.map((item) => {
          const isPlaced = placed.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              disabled={isPlaced}
              onClick={() => handleTap(item.id)}
              className={`flex min-h-[108px] flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                isPlaced
                  ? 'border-[#D5E2DC] bg-[#F2F6F4] opacity-45'
                  : 'border-[#D5E2DC] bg-white hover:border-[#0F6B50] hover:shadow-sm'
              } ${shakeId === item.id ? 'animate-shake border-[#B9414C]' : ''}`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl" aria-hidden="true">{item.emoji}</span>
                <span className="text-base font-semibold text-[#152A23]">{item.title}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4A635B]">{item.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
 * GAME 2: Star Quiz (15 exact questions)
 * ============================================================ */
export function GameStarQuiz({ onComplete, onBack }: GameProps) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = quizQuestions[index];

  const reset = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  const handleChoose = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === q.correct) {
      setScore((s) => s + 1);
      celebrate();
    } else {
      playSoftTryAgain();
    }
  };

  const handleNext = () => {
    if (index + 1 >= quizQuestions.length) {
      setFinished(true);
      celebrateVictory();
      onComplete(2, 4);
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  };

  if (finished) {
    return (
      <VictoryCard
        title={`Star Quiz Complete: ${score} / ${quizQuestions.length}`}
        message="MashaAllah! You answered all 15 questions about the story of Prophet Adam (AS)."
        onPlayAgain={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold tabular-nums">
        <span className="text-[#4A635B]">Question {index + 1} of {quizQuestions.length}</span>
        <span className="text-[#8A5A0F]">Score: {score} ★</span>
      </div>

      {/* Progress bar */}
      <div className="h-2.5 overflow-hidden rounded-full bg-[#E1EAE5]">
        <div
          className="h-full rounded-full bg-[#0F6B50] transition-all duration-300"
          style={{ width: `${((index + (picked !== null ? 1 : 0)) / quizQuestions.length) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl border border-[#D5E2DC] bg-white p-6 sm:p-8">
        <span className="text-4xl" aria-hidden="true">{q.emoji}</span>
        <h3 className="font-display mt-3 text-xl font-semibold leading-snug text-[#152A23] sm:text-2xl">
          {q.q}
        </h3>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {q.options.map((opt, optIdx) => {
            const isPicked = picked === optIdx;
            const isRight = picked !== null && optIdx === q.correct;
            const isWrong = isPicked && optIdx !== q.correct;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleChoose(optIdx)}
                disabled={picked !== null}
                className={`min-h-[60px] rounded-xl border px-4 py-3 text-left text-[15px] font-semibold transition-all ${
                  isRight
                    ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D]'
                    : isWrong
                      ? 'border-[#B9414C] bg-[#FCEEEF] text-[#8C2832]'
                      : 'border-[#D5E2DC] bg-[#F8FBF9] text-[#152A23] hover:border-[#0F6B50] hover:bg-white'
                }`}
              >
                {isRight && <span className="mr-1.5" aria-hidden="true">✓</span>}
                {isWrong && <span className="mr-1.5" aria-hidden="true">✗</span>}
                {opt}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="mt-5 space-y-4 rounded-xl bg-[#F2F7F4] p-4">
            <p className="text-sm font-medium text-[#1F4236]">{q.explain}</p>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0F6B50] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B533E]"
            >
              {index + 1 >= quizQuestions.length ? 'See My Stars' : 'Next Question'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
 * GAME 3: Memory Match (8 pairs = 16 cards)
 * ============================================================ */
export function GameMemoryMatch({ onComplete, onBack }: GameProps) {
  const [deck, setDeck] = useState(() => shuffleArray(memoryPairsMaster));
  const [openIndices, setOpenIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const reset = () => {
    setDeck(shuffleArray(memoryPairsMaster));
    setOpenIndices([]);
    setMatchedPairs([]);
    setMoves(0);
    setLocked(false);
  };

  const handleFlip = (idx: number) => {
    if (locked || openIndices.includes(idx) || matchedPairs.includes(deck[idx].pairId)) return;
    playFlip();
    const nextOpen = [...openIndices, idx];
    setOpenIndices(nextOpen);

    if (nextOpen.length === 2) {
      setMoves((m) => m + 1);
      const [aIdx, bIdx] = nextOpen;
      if (isPairMatch({ pairId: deck[aIdx].pairId, index: aIdx }, { pairId: deck[bIdx].pairId, index: bIdx })) {
        const nextMatched = [...matchedPairs, deck[aIdx].pairId];
        setMatchedPairs(nextMatched);
        setOpenIndices([]);
        if (nextMatched.length === 8) {
          celebrateVictory();
          onComplete(3, 3);
        } else {
          celebrate();
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setOpenIndices([]);
          setLocked(false);
        }, 760);
      }
    }
  };

  if (matchedPairs.length === 8) {
    return (
      <VictoryCard
        title="All 8 Pairs Matched!"
        message={`MashaAllah! You matched every pair in ${moves} moves.`}
        onPlayAgain={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold tabular-nums">
        <span className="text-[#4A635B]">Pairs found: <strong className="text-[#0F6B50]">{matchedPairs.length} / 8</strong></span>
        <span className="text-[#4A635B]">Moves: {moves}</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {deck.map((card, idx) => {
          const isMatched = matchedPairs.includes(card.pairId);
          const isOpen = isMatched || openIndices.includes(idx);
          return (
            <button
              key={`${card.pairId}-${card.text}`}
              type="button"
              onClick={() => handleFlip(idx)}
              aria-label={isOpen ? card.text : `Hidden memory card ${idx + 1}`}
              className={`flex min-h-[104px] flex-col items-center justify-center rounded-2xl border p-3 text-center transition-all ${
                isMatched
                  ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D]'
                  : isOpen
                    ? 'border-[#C4841D] bg-[#FFFBF0] text-[#152A23]'
                    : 'border-[#B9CEC5] bg-[#0F6B50] text-white hover:bg-[#0B533E]'
              }`}
            >
              {isOpen ? (
                <>
                  <span className="text-2xl leading-none" aria-hidden="true">{card.icon}</span>
                  <span className="mt-2 text-xs font-semibold leading-snug sm:text-sm">{card.text}</span>
                </>
              ) : (
                <Sparkles className="h-6 w-6 opacity-80" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
 * GAME 4: Good Khalifah (Good or Not Good)
 * ============================================================ */
export function GameGoodKhalifah({ onComplete, onBack }: GameProps) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [done, setDone] = useState(false);

  const card = khalifahCards[idx];

  const reset = () => {
    setIdx(0);
    setScore(0);
    setResult(null);
    setDone(false);
  };

  const handlePick = (choiceGood: boolean) => {
    if (result) return;
    const ok = choiceGood === card.good;
    if (ok) {
      setScore((s) => s + 1);
      celebrate();
    } else {
      playSoftTryAgain();
    }
    setResult({ ok, msg: card.msg });
  };

  const nextCard = () => {
    if (idx + 1 >= khalifahCards.length) {
      setDone(true);
      celebrateVictory();
      onComplete(4, 3);
    } else {
      setIdx((i) => i + 1);
      setResult(null);
    }
  };

  if (done) {
    return (
      <VictoryCard
        title="Great Khalifah!"
        message={`You got ${score} / ${khalifahCards.length} right! Keep taking care of the Earth every day.`}
        onPlayAgain={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm font-semibold tabular-nums text-[#4A635B]">
        <span>Card {idx + 1} of {khalifahCards.length}</span>
        <span className="text-[#8A5A0F]">{score} ★</span>
      </div>

      <div className="rounded-3xl border border-[#D5E2DC] bg-white p-7 text-center sm:p-10">
        <span className="text-5xl" aria-hidden="true">{card.emoji}</span>
        <h3 className="font-display mx-auto mt-4 max-w-md text-2xl font-semibold text-[#152A23]">
          {card.text}
        </h3>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={result !== null}
            onClick={() => handlePick(true)}
            className="min-h-[60px] rounded-2xl border-2 border-[#0F6B50] bg-[#ECF3EF] px-6 py-3.5 text-lg font-semibold text-[#0F523D] transition-colors hover:bg-[#DCF0E8] disabled:opacity-60"
          >
            ✓ Good Khalifah
          </button>
          <button
            type="button"
            disabled={result !== null}
            onClick={() => handlePick(false)}
            className="min-h-[60px] rounded-2xl border-2 border-[#B9414C] bg-[#FCEEEF] px-6 py-3.5 text-lg font-semibold text-[#8C2832] transition-colors hover:bg-[#F9DFE2] disabled:opacity-60"
          >
            ✗ Not Good
          </button>
        </div>

        {result && (
          <div className="mt-6 space-y-4 rounded-2xl bg-[#F2F7F4] p-5">
            <p className={`text-base font-semibold ${result.ok ? 'text-[#0F523D]' : 'text-[#8C2832]'}`}>
              {result.msg}
            </p>
            <button
              type="button"
              onClick={nextCard}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0F6B50] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B533E]"
            >
              {idx + 1 >= khalifahCards.length ? 'Finish Game' : 'Next Card'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
 * GAME 6: Who Said It? (Allah or Iblis)
 * ============================================================ */
export function GameWhoSaidIt({ onComplete, onBack }: GameProps) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<{ ok: boolean; speaker: 'Allah' | 'Iblis' } | null>(null);
  const [done, setDone] = useState(false);

  const round = speakerRounds[idx];

  const reset = () => {
    setIdx(0);
    setScore(0);
    setResult(null);
    setDone(false);
  };

  const handleGuess = (choice: 'Allah' | 'Iblis') => {
    if (result) return;
    const ok = choice === round.speaker;
    if (ok) {
      setScore((s) => s + 1);
      celebrate();
    } else {
      playSoftTryAgain();
    }
    setResult({ ok, speaker: round.speaker });
  };

  const handleNext = () => {
    if (idx + 1 >= speakerRounds.length) {
      setDone(true);
      celebrateVictory();
      onComplete(6, 3);
    } else {
      setIdx((i) => i + 1);
      setResult(null);
    }
  };

  if (done) {
    return (
      <VictoryCard
        title="Who Said It? Complete!"
        message={`MashaAllah! You scored ${score} / ${speakerRounds.length} on the Quran verses.`}
        onPlayAgain={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm font-semibold tabular-nums text-[#4A635B]">
        <span>Round {idx + 1} of {speakerRounds.length}</span>
        <span className="text-[#8A5A0F]">{score} ★</span>
      </div>

      <div className="rounded-3xl border border-[#D5E2DC] bg-white p-6 text-center sm:p-9">
        <p className="text-xs font-semibold tracking-wide text-[#0F6B50]">{round.badge}</p>
        <p dir="rtl" lang="ar" className="font-arabic mt-4 text-[26px] text-[#102F25] sm:text-[32px]">
          {round.arabic}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-[15px] italic text-[#4A635B]">{round.clue}</p>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={result !== null}
            onClick={() => handleGuess('Allah')}
            className="min-h-[60px] rounded-2xl border-2 border-[#0F6B50] bg-[#ECF3EF] px-6 py-3.5 text-lg font-semibold text-[#0F523D] hover:bg-[#DCF0E8] disabled:opacity-60"
          >
            ✨ Allah
          </button>
          <button
            type="button"
            disabled={result !== null}
            onClick={() => handleGuess('Iblis')}
            className="min-h-[60px] rounded-2xl border-2 border-[#B9414C] bg-[#FCEEEF] px-6 py-3.5 text-lg font-semibold text-[#8C2832] hover:bg-[#F9DFE2] disabled:opacity-60"
          >
            ⚠️ Iblis
          </button>
        </div>

        {result && (
          <div className="mt-6 space-y-4 rounded-2xl bg-[#F2F7F4] p-5">
            <p className={`text-base font-semibold ${result.ok ? 'text-[#0F523D]' : 'text-[#8C2832]'}`}>
              {round.explain}
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0F6B50] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B533E]"
            >
              {idx + 1 >= speakerRounds.length ? 'Finish Game' : 'Next Verse'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
 * GAME 7: Pride vs Humility Matching
 * ============================================================ */
export function GamePrideHumility({ onComplete, onBack }: GameProps) {
  const prideList = useMemo(() => humilityPairsMaster.filter((p) => p.type === 'pride'), []);
  const [humbleShuffled, setHumbleShuffled] = useState(() =>
    shuffleArray(humilityPairsMaster.filter((p) => p.type === 'humble'))
  );
  const [selectedPride, setSelectedPride] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [msg, setMsg] = useState('Tap a Pride statement on the left, then its matching Humble choice on the right.');

  const reset = () => {
    setHumbleShuffled(shuffleArray(humilityPairsMaster.filter((p) => p.type === 'humble')));
    setSelectedPride(null);
    setMatched([]);
    setMsg('Tap a Pride statement on the left, then its matching Humble choice on the right.');
  };

  const handleHumbleTap = (pairId: number) => {
    if (selectedPride === null) {
      setMsg('First tap a Pride card on the left!');
      return;
    }
    if (selectedPride === pairId) {
      const next = [...matched, pairId];
      setMatched(next);
      setSelectedPride(null);
      setMsg('Matched! Choosing humility is much better.');
      if (next.length === 4) {
        celebrateVictory();
        onComplete(7, 3);
      } else {
        celebrate();
      }
    } else {
      playSoftTryAgain();
      setMsg('Not that pair — try another Humble choice!');
    }
  };

  if (matched.length === 4) {
    return (
      <VictoryCard
        title="Humility Champion!"
        message="MashaAllah! You matched all 4 Pride phrases with their kind, humble opposites."
        onPlayAgain={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-[#4A635B]">{msg}</p>
        <span className="text-sm font-semibold text-[#0F6B50] tabular-nums">{matched.length} / 4 matched</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold tracking-wide text-[#8C2832]">Pride (Kibr)</h3>
          {prideList.map((p) => {
            const isDone = matched.includes(p.pairId);
            const isSel = selectedPride === p.pairId;
            return (
              <button
                key={p.pairId}
                type="button"
                disabled={isDone}
                onClick={() => {
                  playChime();
                  setSelectedPride(p.pairId);
                  setMsg('Now tap the matching Humble choice!');
                }}
                className={`flex min-h-[68px] w-full items-center gap-3 rounded-2xl border p-4 text-left text-[15px] font-semibold transition-all ${
                  isDone
                    ? 'border-[#D5E2DC] bg-[#F2F6F4] text-[#7B9289] line-through'
                    : isSel
                      ? 'border-[#C4841D] bg-[#FCF3DC] text-[#152A23] ring-2 ring-[#F2B84B]/60'
                      : 'border-[#E6B8BD] bg-[#FCEEEF] text-[#8C2832] hover:border-[#B9414C]'
                }`}
              >
                <span className="text-xl" aria-hidden="true">{p.badge}</span>
                <span>{p.text}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold tracking-wide text-[#0F523D]">Humility</h3>
          {humbleShuffled.map((h) => {
            const isDone = matched.includes(h.pairId);
            return (
              <button
                key={h.pairId}
                type="button"
                disabled={isDone}
                onClick={() => handleHumbleTap(h.pairId)}
                className={`flex min-h-[68px] w-full items-center gap-3 rounded-2xl border p-4 text-left text-[15px] font-semibold transition-all ${
                  isDone
                    ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D]'
                    : 'border-[#B9D7CA] bg-white text-[#152A23] hover:border-[#0F6B50] hover:bg-[#ECF3EF]'
                }`}
              >
                <span className="text-xl" aria-hidden="true">{isDone ? '✓' : '🌿'}</span>
                <span>{h.text}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 * GAME 9: Whisper vs Guidance Sorting (8 cards)
 * ============================================================ */
export function GameWhisperGuidance({ onComplete, onBack }: GameProps) {
  const [cards, setCards] = useState(() => shuffleArray(conveyorCards));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [done, setDone] = useState(false);

  const card = cards[idx];

  const reset = () => {
    setCards(shuffleArray(conveyorCards));
    setIdx(0);
    setScore(0);
    setResult(null);
    setDone(false);
  };

  const handleSort = (type: 'whisper' | 'guidance') => {
    if (result) return;
    const ok = type === card.type;
    if (ok) {
      setScore((s) => s + 1);
      celebrate();
    } else {
      playSoftTryAgain();
    }
    setResult({ ok, msg: card.msg });
  };

  const handleNext = () => {
    if (idx + 1 >= cards.length) {
      setDone(true);
      celebrateVictory();
      onComplete(9, 3);
    } else {
      setIdx((i) => i + 1);
      setResult(null);
    }
  };

  if (done) {
    return (
      <VictoryCard
        title="Sorting Complete!"
        message={`Awesome! You sorted ${score} / ${cards.length} cards correctly between Tricky Whispers and Safe Guidance.`}
        onPlayAgain={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm font-semibold tabular-nums text-[#4A635B]">
        <span>Card {idx + 1} of {cards.length}</span>
        <span className="text-[#8A5A0F]">{score} ★</span>
      </div>

      <div className="rounded-3xl border border-[#D5E2DC] bg-white p-7 text-center sm:p-10">
        <span className="text-5xl" aria-hidden="true">{card.emoji}</span>
        <h3 className="font-display mx-auto mt-4 max-w-md text-2xl font-semibold text-[#152A23]">
          {card.text}
        </h3>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={result !== null}
            onClick={() => handleSort('whisper')}
            className="min-h-[60px] rounded-2xl border-2 border-[#B9414C] bg-[#FCEEEF] px-6 py-3.5 text-lg font-semibold text-[#8C2832] hover:bg-[#F9DFE2] disabled:opacity-60"
          >
            💨 Tricky Whisper
          </button>
          <button
            type="button"
            disabled={result !== null}
            onClick={() => handleSort('guidance')}
            className="min-h-[60px] rounded-2xl border-2 border-[#0F6B50] bg-[#ECF3EF] px-6 py-3.5 text-lg font-semibold text-[#0F523D] hover:bg-[#DCF0E8] disabled:opacity-60"
          >
            🧭 Safe Guidance
          </button>
        </div>

        {result && (
          <div className="mt-6 space-y-4 rounded-2xl bg-[#F2F7F4] p-5">
            <p className={`text-base font-semibold ${result.ok ? 'text-[#0F523D]' : 'text-[#8C2832]'}`}>
              {result.msg}
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0F6B50] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B533E]"
            >
              {idx + 1 >= cards.length ? 'Finish Game' : 'Next Card'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
 * GAME 10: Build the Forgiveness Dua in Order (with Hint!)
 * ============================================================ */
export function GameDuaBuilder({ onComplete, onBack }: GameProps) {
  const [pool, setPool] = useState(() => shuffleArray(duaBlocksMaster));
  const [placed, setPlaced] = useState<number[]>([]);
  const [hintStep, setHintStep] = useState<number | null>(null);
  const [msg, setMsg] = useState('Tap the 5 blocks in order to build the Forgiveness Dua from Surah Al-A\'raf: 23.');

  const reset = () => {
    setPool(shuffleArray(duaBlocksMaster));
    setPlaced([]);
    setHintStep(null);
    setMsg('Tap the 5 blocks in order to build the Forgiveness Dua from Surah Al-A\'raf: 23.');
  };

  const handlePick = (step: number) => {
    if (placed.includes(step)) return;
    if (checkDuaStep(placed.length, step)) {
      const next = [...placed, step];
      setPlaced(next);
      setHintStep(null);
      setMsg('Beautiful! Now find the next part of the dua.');
      if (next.length === duaBlocksMaster.length) {
        celebrateVictory();
        onComplete(10, 4);
      } else {
        playChime();
      }
    } else {
      playSoftTryAgain();
      setMsg('Good try! Tap the Hint button if you want a glowing clue.');
    }
  };

  const showHint = () => {
    playChime();
    setHintStep(placed.length);
    setMsg(`Hint: Look for the glowing block — "${duaBlocksMaster[placed.length].en}"`);
  };

  if (placed.length === duaBlocksMaster.length) {
    return (
      <div className="space-y-5">
        <div className="rounded-3xl border-2 border-[#C4841D] bg-[#FFFBF0] p-7 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FCF3DC] text-[#C4841D]">
            <Check className="h-9 w-9" aria-hidden="true" />
          </div>
          <h3 className="font-display mt-4 text-2xl font-semibold text-[#152A23] sm:text-3xl">
            Forgiveness Dua Complete!
          </h3>
          <p dir="rtl" lang="ar" className="font-arabic mt-4 text-[28px] text-[#0F523D] sm:text-[34px]">
            ﴿ {duaBlocksMaster.map((d) => d.ar).join(' ')} ﴾
          </p>
          <p className="mx-auto mt-3 max-w-lg text-[16px] italic text-[#385048]">
            &ldquo;{duaBlocksMaster.map((d) => d.en).join(' ')}&rdquo;
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#0F6B50] px-6 py-3 text-base font-semibold text-white hover:bg-[#0B533E]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Play Again</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[50px] items-center rounded-xl border border-[#D5E2DC] bg-white px-6 py-3 text-base font-semibold text-[#152A23] hover:border-[#0F6B50]"
            >
              All Games
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#4A635B]">{msg}</p>
        <button
          type="button"
          onClick={showHint}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-[#C4841D] bg-[#FCF3DC] px-4 py-2 text-sm font-semibold text-[#8A5A0F] hover:bg-[#F7E6BC]"
        >
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          <span>Hint</span>
        </button>
      </div>

      {/* Assembled dua preview */}
      <div className="min-h-[100px] rounded-2xl border border-[#CFE0D8] bg-[#F2F7F4] p-5 text-center">
        {placed.length === 0 ? (
          <p className="py-4 text-sm font-medium text-[#6C827A]">Your dua will appear here as you tap each block…</p>
        ) : (
          <>
            <p dir="rtl" lang="ar" className="font-arabic text-[26px] text-[#0F523D] sm:text-[30px]">
              {placed.map((s) => duaBlocksMaster[s].ar).join(' ')}
            </p>
            <p className="mt-2 text-[15px] italic text-[#385048]">
              {placed.map((s) => duaBlocksMaster[s].en).join(' ')}
            </p>
          </>
        )}
      </div>

      {/* Tappable dua blocks */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pool.map((block) => {
          const isPlaced = placed.includes(block.step);
          const isHint = hintStep === block.step;
          return (
            <button
              key={block.step}
              type="button"
              disabled={isPlaced}
              onClick={() => handlePick(block.step)}
              className={`flex min-h-[96px] flex-col items-center justify-center rounded-2xl border px-4 py-3 text-center transition-all ${
                isPlaced
                  ? 'border-[#D5E2DC] bg-[#F2F6F4] opacity-40'
                  : isHint
                    ? 'border-2 border-[#C4841D] bg-[#FCF3DC] ring-4 ring-[#F2B84B]/40 animate-pop'
                    : 'border-[#D5E2DC] bg-white hover:border-[#0F6B50] hover:bg-[#ECF3EF]'
              }`}
            >
              <span dir="rtl" lang="ar" className="font-arabic text-2xl text-[#152A23]">
                {block.ar}
              </span>
              <span className="mt-1 text-sm font-semibold text-[#4A635B]">{block.en}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
