import { BookOpen, Gamepad2, HelpCircle, Layers, Star, Volume2, VolumeX } from 'lucide-react';

export type AppSection = 'home' | 'story' | 'games' | 'words' | 'homework';

interface TopBarProps {
  active: AppSection;
  onNavigate: (section: AppSection) => void;
  stars: number;
  soundOn: boolean;
  onToggleSound: () => void;
}

const NAV_ITEMS: { id: AppSection; label: string; icon: typeof BookOpen }[] = [
  { id: 'story', label: 'Story', icon: BookOpen },
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'words', label: 'Word Cards', icon: Layers },
  { id: 'homework', label: 'Homework', icon: HelpCircle },
];

export function TopBar({ active, onNavigate, stars, soundOn, onToggleSound }: TopBarProps) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#D5E2DC] bg-[#F5F8F6]/95 backdrop-blur-sm no-print">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:gap-8 md:px-6">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight text-[#152A23] transition-colors hover:text-[#0F6B50] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6B50] md:text-xl"
          >
            Prophet Adam (AS)
          </button>

          {/* Zone 2: Clean single-line text nav links (desktop) */}
          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6B50] ${
                    isActive ? 'text-[#0F6B50]' : 'text-[#4A635B] hover:text-[#152A23]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#0F6B50]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary star indicator + sound toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? 'Mute sound effects' : 'Turn on sound effects'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5E2DC] bg-white text-[#4A635B] transition-colors hover:border-[#0F6B50] hover:text-[#0F6B50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50]"
            >
              {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
            <div
              aria-label={`Stars earned: ${stars}`}
              className="flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FCF3DC] px-3.5 text-sm font-semibold text-[#8A5A0F] tabular-nums"
            >
              <Star className="h-4 w-4 fill-[#F2B84B] text-[#C4841D]" aria-hidden="true" />
              <span>{stars} Stars</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile bottom thumb bar (compact, keeps combined sticky height well under 15%) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#D5E2DC] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden no-print"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-semibold transition-colors ${
                isActive ? 'text-[#0F6B50]' : 'text-[#4A635B]'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              <span className="truncate max-w-full">{item.label === 'Word Cards' ? 'Words' : item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
