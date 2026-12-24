import { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { vocabCards } from '../data/storyData';
import { playFlip, celebrate } from '../utils/feedback';

interface WordCardsViewProps {
  learnedWords: string[];
  onToggleLearned: (word: string) => void;
}

export function WordCardsView({ learnedWords, onToggleLearned }: WordCardsViewProps) {
  const [flipped, setFlipped] = useState<string[]>([]);

  const toggleFlip = (word: string) => {
    playFlip();
    setFlipped((prev) => (prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word]));
    if (!learnedWords.includes(word)) {
      onToggleLearned(word);
      if (learnedWords.length + 1 === vocabCards.length) {
        celebrate();
      }
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pt-6 pb-28 md:px-6 md:pt-9 md:pb-20">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0F6B50]">Arabic &amp; English Vocabulary</p>
          <h1 className="font-display mt-1 text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold text-[#152A23]">
            Word Cards
          </h1>
          <p className="mt-1 text-[15px] text-[#4A635B]">
            Tap any card to flip it and see the Arabic word and clear meaning.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-[#0F6B50] tabular-nums">
            {learnedWords.length} / {vocabCards.length} explored
          </span>
          {flipped.length > 0 && (
            <button
              type="button"
              onClick={() => setFlipped([])}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D5E2DC] bg-white px-3.5 text-xs font-semibold text-[#4A635B] hover:border-[#0F6B50]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Flip all back</span>
            </button>
          )}
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vocabCards.map((card) => {
          const isFlipped = flipped.includes(card.word);
          const isLearned = learnedWords.includes(card.word);
          return (
            <button
              key={card.word}
              type="button"
              onClick={() => toggleFlip(card.word)}
              aria-pressed={isFlipped}
              aria-label={isFlipped ? `${card.word}: ${card.meaning}. Tap to flip back.` : `${card.word}. Tap to flip and see Arabic and meaning.`}
              className="flip-perspective group block h-[212px] w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50]"
            >
              <div className={`flip-inner relative h-full w-full ${isFlipped ? 'is-flipped' : ''}`}>
                {/* Front Face */}
                <div className="flip-face absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#D5E2DC] bg-white p-6 text-center shadow-sm transition-colors group-hover:border-[#0F6B50]">
                  {isLearned && (
                    <CheckCircle2
                      aria-hidden="true"
                      className="absolute top-3.5 right-3.5 h-5 w-5 text-[#0F6B50]"
                    />
                  )}
                  <span className="text-4xl leading-none" aria-hidden="true">{card.emoji}</span>
                  <h2 className="font-display mt-3 text-xl font-semibold text-[#152A23]">
                    {card.word}
                  </h2>
                  <p className="mt-2 text-xs font-semibold text-[#0F6B50]">Tap to flip</p>
                </div>

                {/* Back Face */}
                <div className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#0F6B50] bg-[#ECF3EF] p-5 text-center">
                  <p className="text-xs font-semibold text-[#0F6B50]">{card.word}</p>
                  <p dir="rtl" lang="ar" className="font-arabic text-3xl font-bold text-[#102F25]">
                    {card.arabic}
                  </p>
                  <p className="text-sm leading-relaxed text-[#25453B]">
                    {card.meaning}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
}
