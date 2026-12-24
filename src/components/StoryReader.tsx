import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircleHeart, Minus, Plus, Square, Volume2 } from 'lucide-react';
import { storyPages, type QuranVerse } from '../data/storyData';
import { getArabicFontSizeClass, getBodyFontSizeClass, type AppProgress } from '../utils/gameLogic';
import { speakStoryText, stopSpeaking } from '../utils/speech';
import { SparklePicture } from './SparklePicture';
import { StoryActivities } from './StoryActivities';
import { CertificateCard } from './CertificateCard';

interface StoryReaderProps {
  currentPage: number;
  progress: AppProgress;
  onChangePage: (pageNumber: number) => void;
  onChangeFontScale: (delta: -1 | 1) => void;
  onAwardStar: (activityKey: string, amount?: number) => void;
  onSaveChildName: (name: string) => void;
}

function VerseBlock({ verse, arabicClass }: { verse: QuranVerse; arabicClass: string }) {
  return (
    <figure className="rounded-2xl border border-[#CFE0D8] bg-[#F2F7F4] p-5 text-center sm:p-7">
      <figcaption className="text-xs font-semibold tracking-wide text-[#0F6B50]">
        {verse.ref}
      </figcaption>
      <p
        dir="rtl"
        lang="ar"
        className={`font-arabic mt-3 font-normal text-[#102F25] ${arabicClass}`}
      >
        {verse.arabic}
      </p>
      <blockquote className="mx-auto mt-3 max-w-2xl text-[15px] italic leading-relaxed text-[#355248] sm:text-[16px]">
        {verse.english}
      </blockquote>
    </figure>
  );
}

export function StoryReader({
  currentPage,
  progress,
  onChangePage,
  onChangeFontScale,
  onAwardStar,
  onSaveChildName,
}: StoryReaderProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const page = storyPages.find((p) => p.number === currentPage) ?? storyPages[0];
  const bodyClass = getBodyFontSizeClass(progress.fontScale);
  const arabicClass = getArabicFontSizeClass(progress.fontScale);

  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleToggleRead = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const verseEnglish = [page.verse?.english, page.verse2?.english, page.verse3?.english]
      .filter(Boolean)
      .join(' ');
    const fullText = `${page.title}. ${page.body} ${verseEnglish} Talk with Mum: ${page.talkWithMum}`;
    const ok = speakStoryText(fullText, () => setIsSpeaking(false));
    setIsSpeaking(ok);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 pt-5 pb-28 md:px-6 md:pt-8 md:pb-20">
      {/* Compact Story Toolbar: Page indicator, Read to me, Bigger/Smaller text */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="text-sm font-semibold text-[#4A635B] tabular-nums">
          Page <span className="text-[#152A23]">{page.number}</span> of 12
          <span className="mx-2 text-[#B3C4BC]" aria-hidden="true">·</span>
          <span className="text-[#0F6B50]">{page.badge}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleRead}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50] ${
              isSpeaking
                ? 'border-[#B9414C] bg-[#FCEEEF] text-[#8C2832]'
                : 'border-[#D5E2DC] bg-white text-[#152A23] hover:border-[#0F6B50] hover:text-[#0F6B50]'
            }`}
          >
            {isSpeaking ? (
              <>
                <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Stop Reading</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Read to me</span>
              </>
            )}
          </button>

          <div className="flex items-center rounded-xl border border-[#D5E2DC] bg-white p-0.5" role="group" aria-label="Text size">
            <button
              type="button"
              onClick={() => onChangeFontScale(-1)}
              disabled={progress.fontScale <= -1}
              aria-label="Smaller text"
              className="flex h-10 items-center gap-1 rounded-lg px-3 text-xs font-semibold text-[#152A23] hover:bg-[#ECF3EF] disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Smaller</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeFontScale(1)}
              disabled={progress.fontScale >= 3}
              aria-label="Bigger text"
              className="flex h-10 items-center gap-1 rounded-lg px-3 text-xs font-semibold text-[#152A23] hover:bg-[#ECF3EF] disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bigger</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Storybook Page Sheet */}
      <article className="space-y-6 rounded-3xl border border-[#D5E2DC] bg-white p-5 shadow-sm sm:p-8 md:p-10">
        {/* Title header */}
        <header className="space-y-2 border-b border-[#E6EEEA] pb-5">
          <p className="text-xs font-semibold tracking-wide text-[#0F6B50]">
            {page.badge} · Page {page.number}
          </p>
          <h1 className="font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.18] text-[#152A23]">
            {page.title}
          </h1>
        </header>

        {/* Sparkle Picture Hero + 3 Picture Tiles */}
        <SparklePicture page={page} />

        {/* Exact Story Body Text */}
        <div className={`whitespace-pre-line text-[#1D352D] ${bodyClass}`} dir="auto">
          {page.body}
        </div>

        {/* Exact Quran Verses */}
        {(page.verse || page.verse2 || page.verse3) && (
          <div className="space-y-4">
            {page.verse && <VerseBlock verse={page.verse} arabicClass={arabicClass} />}
            {page.verse2 && <VerseBlock verse={page.verse2} arabicClass={arabicClass} />}
            {page.verse3 && <VerseBlock verse={page.verse3} arabicClass={arabicClass} />}
          </div>
        )}

        {/* Talk with Mum Family Reflection Card */}
        <aside className="flex items-start gap-3.5 rounded-2xl border border-[#E5D5AE] bg-[#FFFBF0] p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCF3DC] text-[#C4841D]">
            <MessageCircleHeart className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8A5A0F]">Talk with Mum</p>
            <p className="mt-1 text-[16px] font-medium leading-relaxed text-[#2C2415]">
              {page.talkWithMum}
            </p>
          </div>
        </aside>
      </article>

      {/* Interactive Page Activities / Mini-Games */}
      <div className="mt-6 no-print">
        <StoryActivities
          key={page.number}
          pageNumber={page.number}
          completedActivities={progress.completedActivities}
          onAwardStar={onAwardStar}
        />
      </div>

      {/* Page 12 Personalized Name Certificate */}
      {page.number === 12 && (
        <div className="mt-7">
          <CertificateCard
            childName={progress.childName}
            stars={progress.stars}
            gamesCompleted={progress.completedGames.length}
            onSaveName={onSaveChildName}
          />
        </div>
      )}

      {/* Big Clear Back / Next Controls */}
      <nav aria-label="Story pages" className="mt-8 space-y-5 no-print">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onChangePage(Math.max(1, page.number - 1))}
            disabled={page.number === 1}
            className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-[#D5E2DC] bg-white px-5 py-3 text-[16px] font-semibold text-[#152A23] transition-colors hover:border-[#0F6B50] hover:text-[#0F6B50] disabled:cursor-not-allowed disabled:opacity-40 sm:px-7"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            <span>Back</span>
          </button>

          <span className="text-sm font-semibold text-[#4A635B] tabular-nums">
            {page.number} / 12
          </span>

          <button
            type="button"
            onClick={() => onChangePage(Math.min(12, page.number + 1))}
            disabled={page.number === 12}
            className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-[#0F6B50] px-5 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-[#0B533E] disabled:cursor-not-allowed disabled:opacity-40 sm:px-7"
          >
            <span>Next</span>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Quick 1–12 Page Jump Strip */}
        <div className="flex flex-wrap items-center justify-center gap-1.5" role="group" aria-label="Jump to story page">
          {storyPages.map((p) => {
            const isCurrent = p.number === page.number;
            const visited = progress.visitedPages.includes(p.number);
            return (
              <button
                key={p.number}
                type="button"
                onClick={() => onChangePage(p.number)}
                aria-label={`Go to page ${p.number}: ${p.title}`}
                aria-current={isCurrent ? 'page' : undefined}
                className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold tabular-nums transition-all ${
                  isCurrent
                    ? 'bg-[#0F6B50] text-white shadow-sm'
                    : visited
                      ? 'border border-[#B9D7CA] bg-[#ECF3EF] text-[#0F523D] hover:bg-[#DCF0E8]'
                      : 'border border-[#D5E2DC] bg-white text-[#4A635B] hover:border-[#0F6B50]'
                }`}
              >
                {p.number}
              </button>
            );
          })}
        </div>
      </nav>
    </main>
  );
}
