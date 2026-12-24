import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { homeworkItems } from '../data/storyData';
import { playChime } from '../utils/feedback';

export function HomeworkView() {
  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggle = (id: number) => {
    playChime();
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allOpen = openIds.length === homeworkItems.length;

  return (
    <main className="mx-auto max-w-3xl px-4 pt-6 pb-28 md:px-6 md:pt-9 md:pb-20">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0F6B50]">Review Together</p>
          <h1 className="font-display mt-1 text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold text-[#152A23]">
            Homework Questions
          </h1>
          <p className="mt-1 text-[15px] text-[#4A635B]">
            Talk about each question first, then tap to show the answer.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playChime();
            setOpenIds(allOpen ? [] : homeworkItems.map((h) => h.id));
          }}
          className="min-h-[44px] rounded-xl border border-[#D5E2DC] bg-white px-4 py-2 text-sm font-semibold text-[#152A23] hover:border-[#0F6B50] hover:text-[#0F6B50]"
        >
          {allOpen ? 'Hide all answers' : 'Show all answers'}
        </button>
      </header>

      <div className="space-y-3.5">
        {homeworkItems.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className={`block w-full rounded-2xl border p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50] sm:p-6 ${
                isOpen
                  ? 'border-[#0F6B50] bg-[#ECF3EF]'
                  : 'border-[#D5E2DC] bg-white hover:border-[#0F6B50]/60'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-[#0F6B50] tabular-nums">
                    Question {item.id}
                  </span>
                  <h2 className="font-display text-lg font-semibold text-[#152A23] sm:text-xl">
                    {item.question}
                  </h2>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F8F6] text-[#0F6B50]">
                  {isOpen ? <ChevronUp className="h-5 w-5" aria-hidden="true" /> : <ChevronDown className="h-5 w-5" aria-hidden="true" />}
                </span>
              </div>

              {isOpen ? (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-[16px] font-semibold text-[#0F523D]">
                  <Check className="h-5 w-5 shrink-0 text-[#0F6B50]" aria-hidden="true" />
                  <span>{item.answer}</span>
                </div>
              ) : (
                <p className="mt-3 text-sm font-medium text-[#4A635B]">Tap to show answer</p>
              )}
            </button>
          );
        })}
      </div>
    </main>
  );
}
