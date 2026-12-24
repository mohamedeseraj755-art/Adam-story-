import { useState } from 'react';
import { Award, Printer, Sparkles, Star } from 'lucide-react';
import { celebrateVictory } from '../utils/feedback';
import { normalizeChildName } from '../utils/gameLogic';

interface CertificateCardProps {
  childName: string;
  stars: number;
  gamesCompleted: number;
  onSaveName: (name: string) => void;
}

export function CertificateCard({ childName, stars, gamesCompleted, onSaveName }: CertificateCardProps) {
  const [draft, setDraft] = useState(childName);
  const [celebrated, setCelebrated] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeChildName(draft);
    if (!cleaned) return;
    onSaveName(cleaned);
    setCelebrated(true);
    celebrateVictory();
  };

  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const displayName = childName || 'Your Name Here';

  return (
    <section className="space-y-5">
      {/* Name Input Form */}
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-[#D5E2DC] bg-white p-5 sm:p-6 no-print"
      >
        <label htmlFor="certificate-name-input" className="font-display block text-lg font-semibold text-[#152A23]">
          Create Your Name Certificate
        </label>
        <p className="mt-1 text-sm text-[#4A635B]">
          Type your name below and tap Celebrate to put it on the certificate.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            id="certificate-name-input"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Enter child's name..."
            maxLength={40}
            className="min-h-[50px] flex-1 rounded-xl border border-[#C6D6CE] bg-[#F8FBF9] px-4 text-base font-medium text-[#152A23] placeholder:text-[#789088] focus:border-[#0F6B50] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6B50]/20"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F6B50] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#0B533E] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Make Certificate</span>
          </button>
        </div>
      </form>

      {/* Printable Certificate */}
      <div className="certificate-print-area relative overflow-hidden rounded-3xl border-[3px] border-[#C4841D] bg-[#FFFDF7] p-3 sm:p-4 shadow-sm">
        <div className="rounded-2xl border border-[#E5CFA0] bg-white/80 px-6 py-10 text-center sm:px-10 sm:py-12 geo-wash">
          {/* Decorative Islamic geometric seal */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C4841D] bg-[#FCF3DC] text-[#C4841D]">
            <Award className="h-8 w-8" aria-hidden="true" />
          </div>

          <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#8A5A0F]">
            Certificate of Completion
          </p>

          <h3 className="font-display mt-3 text-2xl font-semibold text-[#152A23] sm:text-3xl">
            MashaAllah! This certifies that
          </h3>

          <p
            data-testid="certificate-name"
            className={`font-display mt-5 break-words border-b-2 border-[#E5CFA0] pb-3 text-[clamp(2rem,4.2vw,3.1rem)] font-bold ${
              childName ? 'text-[#0F6B50]' : 'text-[#9BB0A8] italic'
            }`}
          >
            {displayName}
          </p>

          <p className="mx-auto mt-5 max-w-lg text-[16px] leading-relaxed text-[#385048]">
            read all 12 pages of <strong className="font-semibold text-[#152A23]">The Story of Prophet Adam (AS)</strong> and explored its lessons from the Noble Quran with family.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-[#8A5A0F] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-[#F2B84B] text-[#C4841D]" aria-hidden="true" />
              {stars} Stars Earned
            </span>
            <span aria-hidden="true">·</span>
            <span>{gamesCompleted}/10 Games Completed</span>
            <span aria-hidden="true">·</span>
            <span>{today}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D5E2DC] bg-white px-5 py-2.5 text-sm font-semibold text-[#152A23] transition-colors hover:border-[#0F6B50] hover:text-[#0F6B50]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print Certificate</span>
            </button>
            {celebrated && (
              <button
                type="button"
                onClick={celebrateVictory}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FCF3DC] px-5 py-2.5 text-sm font-semibold text-[#8A5A0F] transition-colors hover:bg-[#F9E7BA]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>More Confetti</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
