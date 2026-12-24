import { Award, BookOpen, Gamepad2, HelpCircle, Layers, Star } from 'lucide-react';
import { STORY_IMAGES } from '../data/storyData';
import type { AppSection } from './TopBar';
import type { AppProgress } from '../utils/gameLogic';

interface HomeViewProps {
  progress: AppProgress;
  onStartStory: (pageNumber?: number) => void;
  onNavigate: (section: AppSection) => void;
}

export function HomeView({ progress, onStartStory, onNavigate }: HomeViewProps) {
  const lastVisited = progress.visitedPages.length > 0 ? Math.max(...progress.visitedPages) : 1;
  const pagesRead = progress.visitedPages.length;
  const gamesDone = progress.completedGames.length;

  return (
    <main className="mx-auto max-w-6xl px-4 pt-6 pb-24 md:px-6 md:pt-10 md:pb-16">
      {/* Hero Storybook Cover */}
      <section className="overflow-hidden rounded-3xl border border-[#D5E2DC] bg-white shadow-sm">
        <div className="grid items-stretch lg:grid-cols-12">
          {/* Left reading/action panel */}
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-9 lg:col-span-5 lg:p-11">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#0F6B50]">
                Interactive Family Storybook · Ages 6 &amp; 8
              </p>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] text-[#152A23]">
                The Story of Prophet Adam (AS)
              </h1>
              <p className="text-[16px] leading-[1.7] text-[#4A635B]">
                Read 12 illustrated story pages together with exact Quran verses, play 10 joyful learning games, flip Arabic word cards, and earn a printable name certificate.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  data-start="true"
                  onClick={() => onStartStory(1)}
                  className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#0F6B50] px-7 py-3.5 text-[16px] font-semibold text-white shadow-sm transition-colors hover:bg-[#0B533E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50]"
                >
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                  <span>Start Reading</span>
                </button>
                {lastVisited > 1 && (
                  <button
                    type="button"
                    onClick={() => onStartStory(lastVisited)}
                    className="inline-flex min-h-[54px] shrink-0 items-center justify-center whitespace-nowrap rounded-2xl border border-[#D5E2DC] bg-[#F5F8F6] px-5 py-3.5 text-[15px] font-semibold text-[#152A23] transition-colors hover:border-[#0F6B50] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50]"
                  >
                    Continue Page {lastVisited}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#4A635B] tabular-nums">
                <span className="whitespace-nowrap">{pagesRead}/12 pages</span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">{gamesDone}/10 games</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-[#8A5A0F]">
                  <Star className="h-3.5 w-3.5 fill-[#F2B84B] text-[#C4841D]" aria-hidden="true" />
                  {progress.stars} stars
                </span>
              </div>
            </div>
          </div>

          {/* Right full-bleed gouache illustration */}
          <div className="relative min-h-[260px] bg-[#EBF2EE] lg:col-span-7 lg:min-h-[420px]">
            <img
              src={STORY_IMAGES.coverGarden}
              alt="A lush sunlit garden archway with turquoise mosaic tiles, fountain, and a glowing brass lantern"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Four clean exploration paths */}
      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onStartStory(1)}
          className="group flex min-h-[156px] flex-col justify-between rounded-2xl border border-[#D5E2DC] bg-white p-6 text-left transition-all hover:border-[#0F6B50] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECF3EF] text-[#0F6B50]">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-[#4A635B] tabular-nums">12 pages</span>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-xl font-semibold text-[#152A23] group-hover:text-[#0F6B50]">
              Read the Story
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#4A635B]">
              With Read to me, bigger text, Quran verses, and page mini-games.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('games')}
          className="group flex min-h-[156px] flex-col justify-between rounded-2xl border border-[#D5E2DC] bg-white p-6 text-left transition-all hover:border-[#0F6B50] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCF3DC] text-[#8A5A0F]">
              <Gamepad2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-[#4A635B] tabular-nums">10 games</span>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-xl font-semibold text-[#152A23] group-hover:text-[#0F6B50]">
              Play Games
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#4A635B]">
              Story Order, Star Quiz, Memory Match, Lantern Lanes, and Dua Builder.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('words')}
          className="group flex min-h-[156px] flex-col justify-between rounded-2xl border border-[#D5E2DC] bg-white p-6 text-left transition-all hover:border-[#0F6B50] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECF3EF] text-[#0F6B50]">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-[#4A635B] tabular-nums">14 cards</span>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-xl font-semibold text-[#152A23] group-hover:text-[#0F6B50]">
              Word Cards
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#4A635B]">
              Tap any card to flip between the English word, Arabic, and meaning.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('homework')}
          className="group flex min-h-[156px] flex-col justify-between rounded-2xl border border-[#D5E2DC] bg-white p-6 text-left transition-all hover:border-[#0F6B50] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCF3DC] text-[#8A5A0F]">
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium text-[#4A635B] tabular-nums">5 questions</span>
          </div>
          <div className="mt-4">
            <h2 className="font-display text-xl font-semibold text-[#152A23] group-hover:text-[#0F6B50]">
              Family Homework
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#4A635B]">
              Review key lessons together — tap any question to show the answer.
            </p>
          </div>
        </button>
      </section>

      {/* Quiet Certificate Callout linking directly to Page 12 */}
      <section className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5D5AE] bg-[#FFFBF0] p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FCF3DC] text-[#C4841D]">
            <Award className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#152A23]">
              Name Certificate on Page 12
            </h2>
            <p className="mt-0.5 text-sm text-[#5C533D]">
              Finish the story to personalize and print a family star certificate
              {progress.childName ? ` for ${progress.childName}.` : ' with your child’s name.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onStartStory(12)}
          className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-xl border border-[#C4841D] bg-white px-5 py-2.5 text-sm font-semibold text-[#8A5A0F] transition-colors hover:bg-[#FCF3DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4841D]"
        >
          Open Page 12
        </button>
      </section>
    </main>
  );
}
