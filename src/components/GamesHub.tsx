import { useState } from 'react';
import { ChevronLeft, CheckCircle2 } from 'lucide-react';
import { gamesList, type GameId } from '../data/storyData';
import {
  GameDuaBuilder,
  GameGoodKhalifah,
  GameMemoryMatch,
  GamePrideHumility,
  GameStarQuiz,
  GameStoryOrder,
  GameWhisperGuidance,
  GameWhoSaidIt,
} from './games/PuzzleGames';
import { GameShieldOfChoices, GameStayOffBorder } from './games/ArcadeGames';

interface GamesHubProps {
  completedGames: number[];
  onCompleteGame: (gameId: number, stars?: number) => void;
}

export function GamesHub({ completedGames, onCompleteGame }: GamesHubProps) {
  const [activeId, setActiveId] = useState<GameId | null>(null);
  const activeMeta = gamesList.find((g) => g.id === activeId);

  if (activeId !== null && activeMeta) {
    return (
      <main className="mx-auto max-w-4xl px-4 pt-5 pb-28 md:px-6 md:pt-8 md:pb-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#D5E2DC] pb-4">
          <button
            type="button"
            onClick={() => setActiveId(null)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D5E2DC] bg-white px-4 py-2 text-sm font-semibold text-[#152A23] hover:border-[#0F6B50] hover:text-[#0F6B50]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>All 10 Games</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">{activeMeta.emoji}</span>
            <h1 className="font-display text-xl font-semibold text-[#152A23] sm:text-2xl">
              {activeMeta.id}. {activeMeta.title}
            </h1>
          </div>
        </div>

        {activeId === 1 && <GameStoryOrder onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
        {activeId === 2 && <GameStarQuiz onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
        {activeId === 3 && <GameMemoryMatch onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
        {activeId === 4 && <GameGoodKhalifah onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
        {activeId === 5 && <GameShieldOfChoices onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
        {activeId === 6 && <GameWhoSaidIt onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
        {activeId === 7 && <GamePrideHumility onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
        {activeId === 8 && <GameStayOffBorder onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
        {activeId === 9 && <GameWhisperGuidance onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
        {activeId === 10 && <GameDuaBuilder onComplete={onCompleteGame} onBack={() => setActiveId(null)} />}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pt-6 pb-28 md:px-6 md:pt-9 md:pb-20">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0F6B50]">Play &amp; Practice</p>
          <h1 className="font-display mt-1 text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold text-[#152A23]">
            10 Story Games
          </h1>
          <p className="mt-1 text-[15px] text-[#4A635B]">
            Win stars with sound and confetti as you remember the lessons together.
          </p>
        </div>
        <p className="text-sm font-semibold text-[#0F6B50] tabular-nums">
          {completedGames.length} / 10 completed
        </p>
      </header>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {gamesList.map((game) => {
          const isDone = completedGames.includes(game.id);
          const isFinale = game.id === 10;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => setActiveId(game.id)}
              className={`group flex min-h-[122px] flex-col justify-between rounded-2xl border p-5 text-left transition-all hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50] ${
                isFinale ? 'sm:col-span-2 lg:col-span-3 sm:flex-row sm:items-center sm:gap-6' : ''
              } ${
                isDone
                  ? 'border-[#9AC4B3] bg-[#F1F8F5] hover:border-[#0F6B50]'
                  : isFinale
                    ? 'border-[#E5D5AE] bg-[#FFFBF0] hover:border-[#C4841D]'
                    : 'border-[#D5E2DC] bg-white hover:border-[#0F6B50]'
              }`}
            >
              <div className={`flex items-start justify-between gap-2 ${isFinale ? 'sm:items-center sm:gap-4' : ''}`}>
                <span className="text-3xl leading-none" aria-hidden="true">{game.emoji}</span>
                {isDone ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F6B50] sm:hidden">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Done
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-[#6F877E] tabular-nums sm:hidden">Game {game.id}</span>
                )}
                {!isFinale && (
                  <span className="hidden text-xs font-semibold sm:inline-flex items-center gap-1 text-[#6F877E] tabular-nums">
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-[#0F6B50]">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Done
                      </span>
                    ) : (
                      `Game ${game.id}`
                    )}
                  </span>
                )}
              </div>

              <div className={isFinale ? 'mt-3 flex-1 sm:mt-0' : 'mt-3'}>
                <h2 className="font-display text-lg font-semibold text-[#152A23] group-hover:text-[#0F6B50]">
                  {game.title}
                </h2>
                <p className="mt-0.5 text-sm text-[#4A635B]">{game.subtitle}</p>
              </div>

              {isFinale && (
                <span className="hidden shrink-0 items-center gap-1.5 rounded-xl border border-[#C4841D] bg-white px-4 py-2 text-sm font-semibold text-[#8A5A0F] sm:inline-flex">
                  {isDone ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#0F6B50]" aria-hidden="true" />
                      <span className="text-[#0F6B50]">Play Again</span>
                    </>
                  ) : (
                    'Game 10 · With Hint'
                  )}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </main>
  );
}
