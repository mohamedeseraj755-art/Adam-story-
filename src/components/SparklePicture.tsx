import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { StoryPage } from '../data/storyData';
import { playSparkle } from '../utils/feedback';

interface SparklePictureProps {
  page: StoryPage;
}

/**
 * Handcrafted symbolic SVG artwork for story pages that do not use one of the
 * 6 generated gouache illustrations. Strictly NO people, NO prophets, NO angels.
 */
function SymbolicScene({ type }: { type: NonNullable<StoryPage['sceneType']> }) {
  if (type === 'angels_light') {
    return (
      <svg viewBox="0 0 800 380" className="h-full w-full object-cover" role="img" aria-label="Radiant golden sky over a peaceful green Earth">
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#143D36" />
            <stop offset="55%" stopColor="#1F6254" />
            <stop offset="100%" stopColor="#D7ECE4" />
          </linearGradient>
          <radialGradient id="glow2" cx="50%" cy="32%" r="48%">
            <stop offset="0%" stopColor="#FBE3A1" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#F2B84B" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#F2B84B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="380" fill="url(#sky2)" />
        <circle cx="400" cy="122" r="220" fill="url(#glow2)" />
        {/* Ornamental geometric rings representing harmony and news */}
        <circle cx="400" cy="122" r="82" fill="none" stroke="#F7D98C" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.7" />
        <circle cx="400" cy="122" r="118" fill="none" stroke="#CBE5DB" strokeWidth="1" opacity="0.45" />
        {/* Seven gentle stars */}
        {[
          [180, 90, 8], [260, 150, 6], [310, 66, 7],
          [490, 68, 7], [548, 148, 6], [625, 92, 8], [400, 48, 10],
        ].map(([cx, cy, r], i) => (
          <path
            key={i}
            d={`M${cx} ${cy - r} L${cx + r * 0.35} ${cy - r * 0.35} L${cx + r} ${cy} L${cx + r * 0.35} ${cy + r * 0.35} L${cx} ${cy + r} L${cx - r * 0.35} ${cy + r * 0.35} L${cx - r} ${cy} L${cx - r * 0.35} ${cy - r * 0.35} Z`}
            fill="#FDE7AC"
          />
        ))}
        {/* Peaceful green Earth arc */}
        <ellipse cx="400" cy="400" rx="460" ry="175" fill="#2A7B5F" />
        <ellipse cx="400" cy="410" rx="430" ry="165" fill="#3B9674" />
        <path d="M235 280 Q310 250 370 282 Q440 245 520 278 Q585 268 625 295 Q540 330 430 322 Q325 335 235 280 Z" fill="#5CB58A" opacity="0.65" />
        {/* Fresh sprout on the horizon */}
        <g transform="translate(400, 224)">
          <path d="M0 10 L0 -26" stroke="#164E3C" strokeWidth="5" strokeLinecap="round" />
          <path d="M0 -14 Q-24 -34 -32 -12 Q-14 -4 0 -14 Z" fill="#A9E0A4" />
          <path d="M0 -18 Q24 -38 32 -16 Q14 -8 0 -18 Z" fill="#C7EDB2" />
        </g>
        {/* Subtle clouds */}
        <ellipse cx="145" cy="242" rx="68" ry="18" fill="#FFFFFF" opacity="0.55" />
        <ellipse cx="655" cy="236" rx="74" ry="20" fill="#FFFFFF" opacity="0.5" />
      </svg>
    );
  }

  if (type === 'honor_crown') {
    return (
      <svg viewBox="0 0 800 380" className="h-full w-full object-cover" role="img" aria-label="Seven golden geometric stars symbolizing great honor">
        <defs>
          <radialGradient id="bg4" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#FFF6DC" />
            <stop offset="60%" stopColor="#E6F2EC" />
            <stop offset="100%" stopColor="#C8E0D6" />
          </radialGradient>
        </defs>
        <rect width="800" height="380" fill="url(#bg4)" />
        {/* Central 8-point Islamic geometric rosette */}
        <g transform="translate(400, 190)">
          <circle r="132" fill="none" stroke="#C4841D" strokeWidth="1.5" opacity="0.35" />
          <circle r="98" fill="#FFFFFF" fillOpacity="0.85" stroke="#0F6B50" strokeWidth="2" />
          <rect x="-56" y="-56" width="112" height="112" fill="#FCF3DC" stroke="#C4841D" strokeWidth="2.5" rx="6" />
          <rect x="-56" y="-56" width="112" height="112" fill="#0F6B50" fillOpacity="0.14" stroke="#0F6B50" strokeWidth="2.5" rx="6" transform="rotate(45)" />
          <circle r="28" fill="#F2B84B" />
          <circle r="14" fill="#FFF7DF" />
        </g>
        {/* 7 glowing orbital stars */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const angle = (i / 7) * Math.PI * 2 - Math.PI / 2;
          const x = 400 + Math.cos(angle) * 165;
          const y = 190 + Math.sin(angle) * 126;
          return (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <circle r="20" fill="#FFFFFF" stroke="#C4841D" strokeWidth="1.5" />
              <path d="M0 -11 L3.5 -3.5 L11 0 L3.5 3.5 L0 11 L-3.5 3.5 L-11 0 L-3.5 -3.5 Z" fill="#F2B84B" />
            </g>
          );
        })}
      </svg>
    );
  }

  if (type === 'pride_warning') {
    return (
      <svg viewBox="0 0 800 380" className="h-full w-full object-cover" role="img" aria-label="Symbol comparing calm obedience with refusal out of pride">
        <rect width="800" height="380" fill="#EFF4F1" />
        {/* Left harmonious emerald arch */}
        <g transform="translate(215, 195)">
          <rect x="-150" y="-135" width="300" height="270" rx="28" fill="#DCF0E8" stroke="#0F6B50" strokeWidth="2" />
          <circle cy="-24" r="52" fill="#0F6B50" />
          <path d="M-24 -24 L-7 -6 L27 -40" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <text x="0" y="68" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0F523D" fontFamily="Plus Jakarta Sans, sans-serif">Obeyed</text>
          <text x="0" y="96" textAnchor="middle" fontSize="15" fill="#2A6E57" fontFamily="Plus Jakarta Sans, sans-serif">All 7 places in the Quran</text>
        </g>
        {/* Right calm coral warning panel */}
        <g transform="translate(585, 195)">
          <rect x="-150" y="-135" width="300" height="270" rx="28" fill="#FCEEEF" stroke="#B9414C" strokeWidth="2" />
          <circle cy="-24" r="52" fill="#B9414C" />
          <path d="M-20 -44 L20 -4 M20 -44 L-20 -4" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
          <text x="0" y="68" textAnchor="middle" fontSize="22" fontWeight="700" fill="#8C2832" fontFamily="Plus Jakarta Sans, sans-serif">Refused</text>
          <text x="0" y="96" textAnchor="middle" fontSize="15" fill="#9E3B45" fontFamily="Plus Jakarta Sans, sans-serif">Because of pride (Kibr)</text>
        </g>
        {/* Subtle divider star */}
        <circle cx="400" cy="195" r="24" fill="#FFFFFF" stroke="#D5E2DC" strokeWidth="2" />
        <path d="M400 183 L404 191 L412 195 L404 199 L400 207 L396 199 L388 195 L396 191 Z" fill="#C4841D" />
      </svg>
    );
  }

  if (type === 'fire_clay') {
    return (
      <svg viewBox="0 0 800 380" className="h-full w-full object-cover" role="img" aria-label="Fire flame and gentle earthen clay contrasted side by side">
        <rect width="800" height="380" fill="#F4F6F5" />
        {/* Left warm flame emblem */}
        <g transform="translate(225, 192)">
          <rect x="-165" y="-138" width="330" height="276" rx="28" fill="#FFF1E6" stroke="#DC8048" strokeWidth="2" />
          <path d="M0 -88 C42 -42 58 2 44 38 C32 68 12 76 0 76 C-12 76 -32 68 -44 38 C-58 2 -42 -42 0 -88 Z" fill="#E66B2F" />
          <path d="M0 -42 C22 -14 28 12 20 34 C14 50 5 56 0 56 C-5 56 -14 50 -20 34 C-28 12 -22 -14 0 -42 Z" fill="#F7C55D" />
          <text x="0" y="109" textAnchor="middle" fontSize="20" fontWeight="700" fill="#9A4216" fontFamily="Plus Jakarta Sans, sans-serif">Fire — Iblis&apos;s excuse</text>
        </g>
        {/* Right clay & sprout emblem */}
        <g transform="translate(575, 192)">
          <rect x="-165" y="-138" width="330" height="276" rx="28" fill="#EEF4EE" stroke="#8C6747" strokeWidth="2" />
          <ellipse cx="0" cy="40" rx="76" ry="26" fill="#9B6E4A" />
          <path d="M-46 36 C-54 -8 -34 -34 -18 -40 L18 -40 C34 -34 54 -8 46 36 Z" fill="#B5845C" />
          <ellipse cx="0" cy="-40" rx="22" ry="8" fill="#7D5333" />
          <path d="M0 -42 L0 -74" stroke="#0F6B50" strokeWidth="5" strokeLinecap="round" />
          <path d="M0 -60 Q-22 -78 -26 -58 Q-10 -50 0 -60 Z" fill="#3BA88A" />
          <path d="M0 -64 Q22 -82 26 -62 Q10 -54 0 -64 Z" fill="#5BC19E" />
          <text x="0" y="109" textAnchor="middle" fontSize="20" fontWeight="700" fill="#4D3724" fontFamily="Plus Jakarta Sans, sans-serif">Clay — Honored creation</text>
        </g>
      </svg>
    );
  }

  if (type === 'leaving_path') {
    return (
      <svg viewBox="0 0 800 380" className="h-full w-full object-cover" role="img" aria-label="A bright protective shield standing over the straight path">
        <defs>
          <linearGradient id="bg7" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6F2EE" />
            <stop offset="100%" stopColor="#F8FAF8" />
          </linearGradient>
        </defs>
        <rect width="800" height="380" fill="url(#bg7)" />
        {/* Straight golden-stone path leading to horizon */}
        <polygon points="340,145 460,145 640,380 160,380" fill="#E3EDE8" />
        <line x1="400" y1="145" x2="400" y2="380" stroke="#C4841D" strokeWidth="3" strokeDasharray="12 12" opacity="0.6" />
        {/* Gentle distant hills */}
        <path d="M0 245 Q170 165 340 220 Q500 265 650 185 Q730 148 800 188 L800 380 L0 380 Z" fill="#CBE3D9" opacity="0.5" />
        {/* Protective shield centerpiece */}
        <g transform="translate(400, 178)">
          <path d="M0 -98 L78 -62 L78 8 C78 66 36 102 0 120 C-36 102 -78 66 -78 8 L-78 -62 Z" fill="#0F6B50" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M0 -72 L54 -46 L54 6 C54 48 24 76 0 90 C-24 76 -54 48 -54 6 L-54 -46 Z" fill="#178564" />
          <path d="M0 -34 L9 -11 L34 -11 L14 4 L21 28 L0 14 L-21 28 L-14 4 L-34 -11 L-9 -11 Z" fill="#F2B84B" />
        </g>
        {/* Whisps fading off to the sides */}
        <path d="M90 120 Q135 95 170 125 Q195 148 160 162" fill="none" stroke="#9BB0A8" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
        <path d="M710 120 Q665 95 630 125 Q605 148 640 162" fill="none" stroke="#9BB0A8" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      </svg>
    );
  }

  // whisper_leaves
  return (
    <svg viewBox="0 0 800 380" className="h-full w-full object-cover" role="img" aria-label="Fresh green leaves drifting peacefully past grey whisper clouds">
      <defs>
        <linearGradient id="bg10" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6EFF0" />
          <stop offset="55%" stopColor="#F1F6F3" />
          <stop offset="100%" stopColor="#DCECE3" />
        </linearGradient>
      </defs>
      <rect width="800" height="380" fill="url(#bg10)" />
      {/* Soft wispy whisper swirls on left */}
      <g fill="none" stroke="#8FA39E" strokeLinecap="round" opacity="0.65">
        <path d="M60 130 Q140 90 215 130 Q260 155 290 125" strokeWidth="8" />
        <path d="M95 190 Q175 155 255 195 Q295 215 320 185" strokeWidth="6" />
        <path d="M55 245 Q135 220 205 250" strokeWidth="5" />
      </g>
      {/* Floating vibrant green Paradise leaves */}
      {[
        { x: 465, y: 120, r: -28, s: 1.15, c: '#2A8F68' },
        { x: 585, y: 185, r: 22, s: 1.35, c: '#40A678' },
        { x: 430, y: 248, r: 42, s: 0.95, c: '#58BD89' },
        { x: 675, y: 108, r: -14, s: 0.9, c: '#207554' },
        { x: 640, y: 278, r: -35, s: 1.05, c: '#359B70' },
      ].map((leaf, i) => (
        <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}>
          <path d="M0 -42 C30 -24 38 14 0 44 C-38 14 -30 -24 0 -42 Z" fill={leaf.c} />
          <path d="M0 -30 L0 36" stroke="#D9F2E4" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M0 -8 L14 -16 M0 8 L-14 0 M0 20 L12 12" stroke="#D9F2E4" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
    </svg>
  );
}

export function SparklePicture({ page }: SparklePictureProps) {
  const [imgError, setImgError] = useState(false);
  const [activePic, setActivePic] = useState<number | null>(null);
  const [heroSparkle, setHeroSparkle] = useState(false);

  const handleTapPicture = (idx: number) => {
    setActivePic(idx);
    playSparkle();
    setTimeout(() => {
      setActivePic((cur) => (cur === idx ? null : cur));
    }, 650);
  };

  const handleTapHero = () => {
    setHeroSparkle(true);
    playSparkle();
    setTimeout(() => setHeroSparkle(false), 750);
  };

  return (
    <div className="space-y-4">
      {/* Main storybook illustration frame */}
      <button
        type="button"
        onClick={handleTapHero}
        aria-label={`Sparkle illustration: ${page.imageAlt}`}
        className="group relative block w-full overflow-hidden rounded-2xl border border-[#D5E2DC] bg-[#EBF2EE] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50]"
      >
        <div className="relative aspect-[16/9] w-full sm:aspect-[21/10] md:aspect-[16/8.2]">
          {page.image && !imgError ? (
            <img
              src={page.image}
              alt={page.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <SymbolicScene type={page.sceneType ?? 'angels_light'} />
          )}

          {/* Subtle golden sparkle dots overlay on tap */}
          {heroSparkle && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-around bg-[#F2B84B]/10">
              <Sparkles className="h-10 w-10 text-[#FDE39A] animate-pop drop-shadow" />
              <Sparkles className="h-14 w-14 text-white animate-pop drop-shadow" />
              <Sparkles className="h-9 w-9 text-[#F2B84B] animate-pop drop-shadow" />
            </div>
          )}

          <span
            aria-hidden="true"
            className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#152A23] shadow-sm transition-transform group-hover:scale-105"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C4841D]" />
            Tap to sparkle
          </span>
        </div>
      </button>

      {/* 3 interactive story sparkle picture tiles */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {page.pictures.map((pic, idx) => {
          const isSparkling = activePic === idx;
          return (
            <button
              key={`${page.number}-${pic.label}`}
              type="button"
              onClick={() => handleTapPicture(idx)}
              className={`relative flex min-h-[82px] flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B50] ${
                isSparkling
                  ? 'border-[#F2B84B] bg-[#FCF3DC] animate-pop shadow-sm'
                  : 'border-[#D5E2DC] bg-white hover:border-[#0F6B50]/50 hover:bg-[#F5F9F7]'
              }`}
            >
              {isSparkling && (
                <Sparkles
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 h-3.5 w-3.5 text-[#C4841D] animate-sparkle"
                />
              )}
              <span className="text-2xl sm:text-3xl leading-none" aria-hidden="true">
                {pic.emoji}
              </span>
              <span className="text-xs sm:text-[13px] font-semibold leading-tight text-[#152A23]">
                {pic.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
