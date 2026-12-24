import { useState } from 'react';
import { Check, CheckCircle2, Compass, Footprints, RotateCcw, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { cardQuestionsData, surahsList } from '../data/storyData';
import { celebrate, playChime, playSoftTryAgain } from '../utils/feedback';

interface ActivityProps {
  pageNumber: number;
  completedActivities: string[];
  onAwardStar: (activityKey: string, amount?: number) => void;
}

function DoneBanner({ text }: { text: string }) {
  return (
    <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#DCF0E8] px-4 py-3 text-sm font-semibold text-[#0F523D]">
      <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

/* ---------- PAGE 1: Tap all 7 Surahs ---------- */
function Page1Surahs({ onAwardStar, completed }: { onAwardStar: (k: string, a?: number) => void; completed: boolean }) {
  const [tapped, setTapped] = useState<string[]>(() => (completed ? surahsList.map((s) => s.en) : []));

  const handleTap = (en: string) => {
    if (tapped.includes(en)) {
      playChime();
      return;
    }
    const next = [...tapped, en];
    setTapped(next);
    if (next.length === surahsList.length) {
      celebrate();
      onAwardStar('page-1-surahs', 2);
    } else {
      playChime();
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl font-semibold text-[#152A23]">
          Activity: Tap All 7 Surahs
        </h3>
        <span className="text-sm font-semibold text-[#0F6B50] tabular-nums">
          {tapped.length} / 7 found
        </span>
      </div>
      <p className="mt-1 text-sm text-[#4A635B]">
        Tap each puzzle piece to discover all 7 Surahs where the story of Prophet Adam (AS) appears.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {surahsList.map((s, idx) => {
          const isFound = tapped.includes(s.en);
          return (
            <button
              key={s.en}
              type="button"
              onClick={() => handleTap(s.en)}
              className={`flex min-h-[76px] flex-col items-center justify-center rounded-xl border px-3 py-3 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50] ${
                isFound
                  ? 'border-[#0F6B50] bg-[#ECF3EF] text-[#0F523D] animate-pop'
                  : 'border-[#D5E2DC] bg-[#F8FBF9] text-[#152A23] hover:border-[#0F6B50]/60 hover:bg-white'
              }`}
            >
              <span className="text-xs font-medium text-[#4A635B] tabular-nums">
                {isFound ? <Check className="mx-auto h-4 w-4 text-[#0F6B50]" aria-hidden="true" /> : `Surah ${idx + 1}`}
              </span>
              <span className="mt-0.5 text-sm font-semibold">{s.en}</span>
              <span className="font-arabic text-base leading-tight text-[#0F6B50]" dir="rtl">
                {s.ar}
              </span>
            </button>
          );
        })}
      </div>

      {tapped.length === 7 && (
        <DoneBanner text="MashaAllah! You found all 7 Surahs! (+2 Stars)" />
      )}
    </div>
  );
}

/* ---------- PAGE 2: Reveal what a Khalifah does ---------- */
function Page2Khalifah({ onAwardStar, completed }: { onAwardStar: (k: string, a?: number) => void; completed: boolean }) {
  const [revealed, setRevealed] = useState<number[]>(() => (completed ? [0, 1] : []));
  const items = [
    { emoji: '🌍', title: 'Takes care of the Earth', detail: 'Keeps nature, water, plants, and animals safe and clean.' },
    { emoji: '🤝', title: 'Makes things good', detail: 'Sets affairs right, spreads kindness, and helps others.' },
  ];

  const handleReveal = (idx: number) => {
    if (revealed.includes(idx)) return;
    const next = [...revealed, idx];
    setRevealed(next);
    if (next.length === 2) {
      celebrate();
      onAwardStar('page-2-khalifah', 1);
    } else {
      playChime();
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6">
      <h3 className="font-display text-xl font-semibold text-[#152A23]">
        Activity: Reveal What a Khalifah Does
      </h3>
      <p className="mt-1 text-sm text-[#4A635B]">
        Tap both cards to uncover the special job of a Khalifah (caretaker).
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item, idx) => {
          const open = revealed.includes(idx);
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => handleReveal(idx)}
              className={`min-h-[112px] rounded-xl border p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50] ${
                open
                  ? 'border-[#0F6B50] bg-[#ECF3EF] animate-pop'
                  : 'border-dashed border-[#B2C7BE] bg-[#F8FBF9] hover:border-[#0F6B50] hover:bg-white'
              }`}
            >
              {open ? (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-lg font-semibold text-[#0F523D]">
                    <span aria-hidden="true">{item.emoji}</span>
                    <span>{item.title}</span>
                  </div>
                  <p className="text-sm text-[#2F5246]">{item.detail}</p>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-center text-[#4A635B]">
                  <Sparkles className="h-5 w-5 text-[#C4841D]" aria-hidden="true" />
                  <span className="mt-1.5 text-sm font-semibold">Tap to reveal #{idx + 1}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {revealed.length === 2 && (
        <DoneBanner text="Awesome! A Khalifah takes care of the Earth and makes things good! (+1 Star)" />
      )}
    </div>
  );
}

/* ---------- Single-choice story question (Pages 3 & 5) ---------- */
function SingleChoiceActivity({
  activityKey,
  title,
  prompt,
  options,
  correctIndex,
  correctMessage,
  wrongMessage,
  onAwardStar,
  completed,
}: {
  activityKey: string;
  title: string;
  prompt: string;
  options: { label: string; emoji: string }[];
  correctIndex: number;
  correctMessage: string;
  wrongMessage: string;
  onAwardStar: (k: string, a?: number) => void;
  completed: boolean;
}) {
  const [picked, setPicked] = useState<number | null>(completed ? correctIndex : null);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);

  const handlePick = (idx: number) => {
    setPicked(idx);
    if (idx === correctIndex) {
      celebrate();
      onAwardStar(activityKey, 1);
    } else {
      playSoftTryAgain();
      setShakeIdx(idx);
      setTimeout(() => setShakeIdx(null), 380);
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6">
      <h3 className="font-display text-xl font-semibold text-[#152A23]">{title}</h3>
      <p className="mt-1 text-[15px] text-[#4A635B]">{prompt}</p>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {options.map((opt, idx) => {
          const isCorrect = picked === idx && idx === correctIndex;
          const isWrong = picked === idx && idx !== correctIndex;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => handlePick(idx)}
              className={`flex min-h-[72px] items-center justify-center gap-2.5 rounded-xl border px-4 py-3 text-base font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50] ${
                isCorrect
                  ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D]'
                  : isWrong
                    ? 'border-[#B9414C] bg-[#FCEEEF] text-[#8C2832]'
                    : 'border-[#D5E2DC] bg-[#F8FBF9] text-[#152A23] hover:border-[#0F6B50]/60 hover:bg-white'
              } ${shakeIdx === idx ? 'animate-shake' : ''}`}
            >
              <span className="text-2xl" aria-hidden="true">{opt.emoji}</span>
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
      {picked === correctIndex && <DoneBanner text={correctMessage} />}
      {picked !== null && picked !== correctIndex && (
        <p className="mt-3 text-sm font-medium text-[#8C2832]">{wrongMessage}</p>
      )}
    </div>
  );
}

/* ---------- Reusable 2-question check for Pages 8–12 ---------- */
function TwoQuestionsCard({
  pageNumber,
  onAwardStar,
  completedActivities,
}: {
  pageNumber: number;
  onAwardStar: (k: string, a?: number) => void;
  completedActivities: string[];
}) {
  const qs = cardQuestionsData[pageNumber];
  const [answers, setAnswers] = useState<Record<number, number>>({});

  if (!qs) return null;

  const handleChoose = (qIdx: number, optIdx: number) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    if (optIdx === qs[qIdx].correct) {
      celebrate();
      onAwardStar(`page-${pageNumber}-q${qIdx}`, 1);
    } else {
      playSoftTryAgain();
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6">
      <h3 className="font-display text-xl font-semibold text-[#152A23]">
        Quick Check: 2 Questions
      </h3>
      <div className="mt-5 space-y-6">
        {qs.map((item, qIdx) => {
          const alreadyDone = completedActivities.includes(`page-${pageNumber}-q${qIdx}`);
          const selected = answers[qIdx] ?? (alreadyDone ? item.correct : undefined);
          const isCorrect = selected === item.correct;
          return (
            <div key={item.q} className="space-y-3">
              <p className="text-[16px] font-semibold leading-snug text-[#152A23]">{item.q}</p>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {item.options.map((opt, optIdx) => {
                  const chosen = selected === optIdx;
                  const right = chosen && optIdx === item.correct;
                  const wrong = chosen && optIdx !== item.correct;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleChoose(qIdx, optIdx)}
                      className={`min-h-[54px] rounded-xl border px-4 py-3 text-left text-sm font-semibold leading-snug transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50] ${
                        right
                          ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D]'
                          : wrong
                            ? 'border-[#B9414C] bg-[#FCEEEF] text-[#8C2832]'
                            : 'border-[#D5E2DC] bg-[#F8FBF9] text-[#152A23] hover:border-[#0F6B50]/60 hover:bg-white'
                      }`}
                    >
                      {right && <span className="mr-1.5" aria-hidden="true">✓</span>}
                      {wrong && <span className="mr-1.5" aria-hidden="true">✗</span>}
                      {opt}
                    </button>
                  );
                })}
              </div>
              {isCorrect && (
                <p className="text-sm font-medium text-[#0F523D]">{item.explain}</p>
              )}
              {selected !== undefined && !isCorrect && (
                <p className="text-sm font-medium text-[#8C2832]">Good try! Tap another answer.</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Page 8 Mini-Game: Spot Safe Choices ---------- */
function MiniGameSafeChoices({ onAwardStar, completed }: { onAwardStar: (k: string, a?: number) => void; completed: boolean }) {
  const choices = [
    { id: 'listen', label: 'Listen to loving warnings', emoji: '🛡️', safe: true },
    { id: 'ignore', label: 'Ignore Mum & Dad', emoji: '🙈', safe: false },
    { id: 'dua', label: 'Ask Allah to protect us', emoji: '🤲', safe: true },
    { id: 'wander', label: 'Go near trouble for fun', emoji: '⚠️', safe: false },
    { id: 'friend', label: 'Play with kind friends', emoji: '🤝', safe: true },
  ];
  const [found, setFound] = useState<string[]>(() => (completed ? ['listen', 'dua', 'friend'] : []));
  const [hint, setHint] = useState<string>('');

  const handleTap = (c: (typeof choices)[number]) => {
    if (c.safe) {
      if (found.includes(c.id)) return;
      const next = [...found, c.id];
      setFound(next);
      setHint(`Great choice! "${c.label}" keeps us safe.`);
      if (next.length === 3) {
        celebrate();
        onAwardStar('page-8-mini', 1);
      } else {
        playChime();
      }
    } else {
      playSoftTryAgain();
      setHint('That one is not safe — look for the loving, safe choices!');
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display flex items-center gap-2 text-xl font-semibold text-[#152A23]">
          <ShieldCheck className="h-5 w-5 text-[#0F6B50]" aria-hidden="true" />
          Mini Game: Spot Safe Choices
        </h3>
        <span className="text-sm font-semibold text-[#0F6B50] tabular-nums">{found.length} / 3 safe choices</span>
      </div>
      <p className="mt-1 text-sm text-[#4A635B]">Tap the 3 safe choices that help keep us protected.</p>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {choices.map((c) => {
          const isFound = found.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleTap(c)}
              className={`flex min-h-[60px] items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                isFound
                  ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D]'
                  : 'border-[#D5E2DC] bg-[#F8FBF9] text-[#152A23] hover:border-[#0F6B50]/60'
              }`}
            >
              <span className="text-xl" aria-hidden="true">{c.emoji}</span>
              <span>{c.label}</span>
            </button>
          );
        })}
      </div>
      {hint && found.length < 3 && <p className="mt-3 text-sm font-medium text-[#4A635B]">{hint}</p>}
      {found.length === 3 && <DoneBanner text="MashaAllah! You spotted all 3 safe choices! (+1 Star)" />}
    </div>
  );
}

/* ---------- Page 9 Mini-Game: Step Away From the Tree 3 Times ---------- */
function MiniGameStepAway({ onAwardStar, completed }: { onAwardStar: (k: string, a?: number) => void; completed: boolean }) {
  const [steps, setSteps] = useState(completed ? 3 : 0);

  const handleStep = () => {
    if (steps >= 3) return;
    const next = steps + 1;
    setSteps(next);
    if (next === 3) {
      celebrate();
      onAwardStar('page-9-mini', 1);
    } else {
      playChime();
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display flex items-center gap-2 text-xl font-semibold text-[#152A23]">
          <Footprints className="h-5 w-5 text-[#0F6B50]" aria-hidden="true" />
          Mini Game: Step Away From the Tree 3 Times
        </h3>
        <span className="text-sm font-semibold text-[#0F6B50] tabular-nums">{steps} / 3 steps</span>
      </div>
      <p className="mt-1 text-sm text-[#4A635B]">Stay far away from temptation early! Tap the button to take 3 safe steps back.</p>

      {/* Safe pathway track */}
      <div className="mt-4 grid grid-cols-4 gap-2 rounded-2xl border border-[#D5E2DC] bg-[#F1F6F3] p-3">
        {[
          { label: 'Tree', emoji: '🌳', danger: true },
          { label: 'Step 1', emoji: '👣', danger: false },
          { label: 'Step 2', emoji: '👣', danger: false },
          { label: 'Safe Zone', emoji: '🛡️', danger: false },
        ].map((slot, idx) => {
          const isHere = steps === idx;
          return (
            <div
              key={slot.label}
              className={`flex min-h-[82px] flex-col items-center justify-center rounded-xl border text-center transition-all ${
                slot.danger
                  ? 'border-[#E6B8BD] bg-[#FCEEEF] text-[#8C2832]'
                  : isHere
                    ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D] animate-pop'
                    : idx < steps
                      ? 'border-[#B9D7CA] bg-white text-[#4A635B]'
                      : 'border-[#D5E2DC] bg-white/70 text-[#4A635B]'
              }`}
            >
              <span className="text-2xl" aria-hidden="true">
                {isHere ? '🏮' : slot.emoji}
              </span>
              <span className="mt-1 text-[11px] font-semibold">{slot.label}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleStep}
          disabled={steps >= 3}
          className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#0F6B50] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#0B533E] disabled:opacity-50"
        >
          <Footprints className="h-5 w-5" aria-hidden="true" />
          <span>{steps >= 3 ? 'Safely Away!' : 'Step Away'}</span>
        </button>
        {steps > 0 && steps < 3 && (
          <button
            type="button"
            onClick={() => setSteps(0)}
            className="inline-flex min-h-[50px] items-center gap-1.5 rounded-xl border border-[#D5E2DC] px-4 text-sm font-semibold text-[#4A635B] hover:border-[#0F6B50]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
          </button>
        )}
      </div>

      {steps === 3 && <DoneBanner text="Smart move! Stepping away early keeps us safe! (+1 Star)" />}
    </div>
  );
}

/* ---------- Page 10 Mini-Game: Pop the Whispers ---------- */
function MiniGamePopWhispers({ onAwardStar, completed }: { onAwardStar: (k: string, a?: number) => void; completed: boolean }) {
  const whispers = [
    { id: 1, text: '"Just peek!"' },
    { id: 2, text: '"Break the rule"' },
    { id: 3, text: '"Hide your mistake"' },
    { id: 4, text: '"Live forever!"' },
  ];
  const [popped, setPopped] = useState<number[]>(() => (completed ? [1, 2, 3, 4] : []));

  const handlePop = (id: number) => {
    if (popped.includes(id)) return;
    const next = [...popped, id];
    setPopped(next);
    if (next.length === whispers.length) {
      celebrate();
      onAwardStar('page-10-mini', 1);
    } else {
      playChime();
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl font-semibold text-[#152A23]">
          Mini Game: Pop the Whispers
        </h3>
        <span className="text-sm font-semibold text-[#0F6B50] tabular-nums">{popped.length} / {whispers.length} popped</span>
      </div>
      <p className="mt-1 text-sm text-[#4A635B]">Tap every tricky whisper bubble to pop it away and replace it with truth!</p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {whispers.map((w) => {
          const isPopped = popped.includes(w.id);
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => handlePop(w.id)}
              className={`flex min-h-[82px] flex-col items-center justify-center rounded-2xl border px-3 py-4 text-center transition-all ${
                isPopped
                  ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D] animate-pop'
                  : 'border-[#BFCED0] bg-[#EFF4F5] text-[#3B4E52] hover:scale-[1.02] hover:border-[#B9414C]'
              }`}
            >
              {isPopped ? (
                <>
                  <Sparkles className="h-5 w-5 text-[#C4841D]" aria-hidden="true" />
                  <span className="mt-1 text-sm font-semibold">Popped! Say no.</span>
                </>
              ) : (
                <>
                  <span className="text-xl" aria-hidden="true">💨</span>
                  <span className="mt-1 text-sm font-semibold">{w.text}</span>
                </>
              )}
            </button>
          );
        })}
      </div>

      {popped.length === whispers.length && (
        <DoneBanner text="Awesome! You popped all the tricky whispers! (+1 Star)" />
      )}
    </div>
  );
}

/* ---------- Page 11 Mini-Game: 3 Steps of Saying Sorry ---------- */
function MiniGameSorrySteps({ onAwardStar, completed }: { onAwardStar: (k: string, a?: number) => void; completed: boolean }) {
  const ordered = [
    { step: 1, title: 'Notice the mistake', desc: 'Stop and own up to it instead of hiding.' },
    { step: 2, title: 'Say sorry to Allah', desc: 'Ask Allah to forgive us and have mercy.' },
    { step: 3, title: 'Try to do better', desc: 'Follow Allah\'s guidance next time.' },
  ];
  const displayOrder = [ordered[1], ordered[2], ordered[0]];
  const [picked, setPicked] = useState<number[]>(() => (completed ? [1, 2, 3] : []));
  const [wrongMsg, setWrongMsg] = useState('');

  const handlePick = (step: number) => {
    if (picked.includes(step)) return;
    if (step === picked.length + 1) {
      const next = [...picked, step];
      setPicked(next);
      setWrongMsg('');
      if (next.length === 3) {
        celebrate();
        onAwardStar('page-11-mini', 1);
      } else {
        playChime();
      }
    } else {
      playSoftTryAgain();
      setWrongMsg(`Try Step ${picked.length + 1} first!`);
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl font-semibold text-[#152A23]">
          Mini Game: 3 Steps of Saying Sorry
        </h3>
        <span className="text-sm font-semibold text-[#0F6B50] tabular-nums">{picked.length} / 3 in order</span>
      </div>
      <p className="mt-1 text-sm text-[#4A635B]">Tap the 3 steps in order: first notice, then ask forgiveness, then do better.</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {displayOrder.map((s) => {
          const orderPos = picked.indexOf(s.step);
          const done = orderPos !== -1;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => handlePick(s.step)}
              className={`flex min-h-[104px] flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                done
                  ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D]'
                  : 'border-[#D5E2DC] bg-[#F8FBF9] text-[#152A23] hover:border-[#0F6B50]/60'
              }`}
            >
              <span className="text-xs font-semibold uppercase tracking-wide">
                {done ? `Step ${orderPos + 1} ✓` : 'Tap in order'}
              </span>
              <span className="mt-1 text-base font-semibold">{s.title}</span>
              <span className="mt-1 text-xs leading-relaxed opacity-85">{s.desc}</span>
            </button>
          );
        })}
      </div>

      {wrongMsg && <p className="mt-3 text-sm font-medium text-[#8C2832]">{wrongMsg}</p>}
      {picked.length === 3 && (
        <DoneBanner text="MashaAllah! Allah is At-Tawwab (Most Forgiving) and Ar-Rahim (Most Merciful)! (+1 Star)" />
      )}
    </div>
  );
}

/* ---------- Page 12 Mini-Game: Follow the Guidance Map ---------- */
function MiniGameGuidanceMap({ onAwardStar, completed }: { onAwardStar: (k: string, a?: number) => void; completed: boolean }) {
  const stops = [
    { step: 1, emoji: '🌍', label: 'Start on Earth' },
    { step: 2, emoji: '📖', label: 'Read Quran' },
    { step: 3, emoji: '🤲', label: 'Make Dua' },
    { step: 4, emoji: '🧭', label: 'Guided Path!' },
  ];
  const [reached, setReached] = useState(completed ? 4 : 1);

  const handleStop = (step: number) => {
    if (step === reached + 1) {
      setReached(step);
      if (step === 4) {
        celebrate();
        onAwardStar('page-12-mini', 1);
      } else {
        playChime();
      }
    } else if (step > reached + 1) {
      playSoftTryAgain();
    }
  };

  return (
    <div className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display flex items-center gap-2 text-xl font-semibold text-[#152A23]">
          <Compass className="h-5 w-5 text-[#0F6B50]" aria-hidden="true" />
          Mini Game: Follow the Guidance Map
        </h3>
        <span className="text-sm font-semibold text-[#0F6B50] tabular-nums">{reached} / 4 stops</span>
      </div>
      <p className="mt-1 text-sm text-[#4A635B]">Tap the next glowing stepping stone to walk along the guided path!</p>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {stops.map((stop) => {
          const done = stop.step <= reached;
          const isNext = stop.step === reached + 1;
          return (
            <button
              key={stop.step}
              type="button"
              onClick={() => handleStop(stop.step)}
              className={`flex min-h-[90px] flex-col items-center justify-center rounded-xl border px-3 py-3 text-center transition-all ${
                done
                  ? 'border-[#0F6B50] bg-[#DCF0E8] text-[#0F523D]'
                  : isNext
                    ? 'border-[#C4841D] bg-[#FCF3DC] text-[#8A5A0F] ring-2 ring-[#F2B84B]/50 hover:scale-[1.02]'
                    : 'border-[#D5E2DC] bg-[#F8FBF9] text-[#6B827A]'
              }`}
            >
              <span className="text-2xl" aria-hidden="true">{stop.emoji}</span>
              <span className="mt-1 text-xs font-semibold">{stop.step}. {stop.label}</span>
              {isNext && (
                <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-bold">
                  <Star className="h-3 w-3 fill-[#F2B84B] text-[#C4841D]" aria-hidden="true" />
                  Tap next
                </span>
              )}
            </button>
          );
        })}
      </div>

      {reached === 4 && (
        <DoneBanner text="Wonderful! Following Allah's guidance keeps us safe and never lost! (+1 Star)" />
      )}
    </div>
  );
}

export function StoryActivities({ pageNumber, completedActivities, onAwardStar }: ActivityProps) {
  if (pageNumber === 1) {
    return <Page1Surahs onAwardStar={onAwardStar} completed={completedActivities.includes('page-1-surahs')} />;
  }
  if (pageNumber === 2) {
    return <Page2Khalifah onAwardStar={onAwardStar} completed={completedActivities.includes('page-2-khalifah')} />;
  }
  if (pageNumber === 3) {
    return (
      <SingleChoiceActivity
        activityKey="page-3-clay"
        title="Activity: What Was Prophet Adam (AS) Created From?"
        prompt="Pick the right answer from the Noble Quran."
        options={[
          { label: 'Ice', emoji: '🧊' },
          { label: 'Clay', emoji: '🟤' },
          { label: 'Clouds', emoji: '☁️' },
        ]}
        correctIndex={1}
        correctMessage="Awesome! Allah created Prophet Adam (AS) from clay (Tin)! (+1 Star)"
        wrongMessage="Not quite! Check the verse from Surah Sad: 71 and try again."
        onAwardStar={onAwardStar}
        completed={completedActivities.includes('page-3-clay')}
      />
    );
  }
  if (pageNumber === 5) {
    return (
      <SingleChoiceActivity
        activityKey="page-5-arrogance"
        title="Activity: Why Did Iblis Refuse?"
        prompt="Choose why Iblis refused to obey Allah's command."
        options={[
          { label: 'sleepy', emoji: '😴' },
          { label: 'arrogance', emoji: '⚠️' },
          { label: 'did not hear', emoji: '👂' },
        ]}
        correctIndex={1}
        correctMessage="Correct! Iblis refused because of his arrogance (Kibr)! (+1 Star)"
        wrongMessage="Good try! Look at Surah Al-Baqarah: 34 and try again."
        onAwardStar={onAwardStar}
        completed={completedActivities.includes('page-5-arrogance')}
      />
    );
  }

  if (pageNumber >= 8 && pageNumber <= 12) {
    return (
      <div className="space-y-5">
        <TwoQuestionsCard
          pageNumber={pageNumber}
          onAwardStar={onAwardStar}
          completedActivities={completedActivities}
        />
        {pageNumber === 8 && (
          <MiniGameSafeChoices onAwardStar={onAwardStar} completed={completedActivities.includes('page-8-mini')} />
        )}
        {pageNumber === 9 && (
          <MiniGameStepAway onAwardStar={onAwardStar} completed={completedActivities.includes('page-9-mini')} />
        )}
        {pageNumber === 10 && (
          <MiniGamePopWhispers onAwardStar={onAwardStar} completed={completedActivities.includes('page-10-mini')} />
        )}
        {pageNumber === 11 && (
          <MiniGameSorrySteps onAwardStar={onAwardStar} completed={completedActivities.includes('page-11-mini')} />
        )}
        {pageNumber === 12 && (
          <MiniGameGuidanceMap onAwardStar={onAwardStar} completed={completedActivities.includes('page-12-mini')} />
        )}
      </div>
    );
  }

  return null;
}
