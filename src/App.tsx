/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { TopBar, type AppSection } from './components/TopBar';
import { HomeView } from './components/HomeView';
import { StoryReader } from './components/StoryReader';
import { GamesHub } from './components/GamesHub';
import { WordCardsView } from './components/WordCardsView';
import { HomeworkView } from './components/HomeworkView';
import { ConfettiOverlay } from './components/ConfettiOverlay';
import { setSoundEnabled } from './utils/feedback';
import {
  DEFAULT_PROGRESS,
  awardStarOnce,
  clampFontScale,
  markGameCompleted,
  type AppProgress,
} from './utils/gameLogic';

const STORAGE_KEY = 'prophet-adam-storybook-v1';

function loadProgress(): AppProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AppProgress>;
    return {
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      completedActivities: Array.isArray(parsed.completedActivities) ? parsed.completedActivities : [],
      completedGames: Array.isArray(parsed.completedGames) ? parsed.completedGames : [],
      visitedPages: Array.isArray(parsed.visitedPages) && parsed.visitedPages.length > 0 ? parsed.visitedPages : [1],
      learnedWords: Array.isArray(parsed.learnedWords) ? parsed.learnedWords : [],
      childName: typeof parsed.childName === 'string' ? parsed.childName : '',
      fontScale: typeof parsed.fontScale === 'number' ? clampFontScale(parsed.fontScale) : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [section, setSection] = useState<AppSection>(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('autostart') === '1') {
      return 'story';
    }
    return 'home';
  });
  const [storyPage, setStoryPage] = useState(1);
  const [progress, setProgress] = useState<AppProgress>(loadProgress);
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues
    }
  }, [progress]);

  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    document.body.dataset.state = section;
  }, [section]);

  const handleNavigate = (next: AppSection) => {
    setSection(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartStory = (pageNumber = 1) => {
    const safePage = Math.max(1, Math.min(12, pageNumber));
    setStoryPage(safePage);
    setProgress((prev) =>
      prev.visitedPages.includes(safePage)
        ? prev
        : { ...prev, visitedPages: [...prev.visitedPages, safePage] }
    );
    setSection('story');
  };

  const handleChangeStoryPage = (pageNumber: number) => {
    const safePage = Math.max(1, Math.min(12, pageNumber));
    setStoryPage(safePage);
    setProgress((prev) =>
      prev.visitedPages.includes(safePage)
        ? prev
        : { ...prev, visitedPages: [...prev.visitedPages, safePage] }
    );
  };

  const handleChangeFontScale = (delta: -1 | 1) => {
    setProgress((prev) => ({
      ...prev,
      fontScale: clampFontScale(prev.fontScale + delta),
    }));
  };

  const handleAwardStar = (activityKey: string, amount = 1) => {
    setProgress((prev) => awardStarOnce(prev, activityKey, amount).next);
  };

  const handleCompleteGame = (gameId: number, stars = 3) => {
    setProgress((prev) => markGameCompleted(prev, gameId, stars).next);
  };

  const handleSaveChildName = (childName: string) => {
    setProgress((prev) => {
      const withCert = awardStarOnce(prev, 'certificate-created', 2).next;
      return { ...withCert, childName };
    });
  };

  const handleToggleLearnedWord = (word: string) => {
    setProgress((prev) =>
      prev.learnedWords.includes(word)
        ? prev
        : { ...prev, learnedWords: [...prev.learnedWords, word] }
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F8F6] text-[#152A23]">
      <ConfettiOverlay />
      <TopBar
        active={section}
        onNavigate={handleNavigate}
        stars={progress.stars}
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((s) => !s)}
      />

      {section === 'home' && (
        <HomeView
          progress={progress}
          onStartStory={handleStartStory}
          onNavigate={handleNavigate}
        />
      )}

      {section === 'story' && (
        <StoryReader
          currentPage={storyPage}
          progress={progress}
          onChangePage={handleChangeStoryPage}
          onChangeFontScale={handleChangeFontScale}
          onAwardStar={handleAwardStar}
          onSaveChildName={handleSaveChildName}
        />
      )}

      {section === 'games' && (
        <GamesHub
          completedGames={progress.completedGames}
          onCompleteGame={handleCompleteGame}
        />
      )}

      {section === 'words' && (
        <WordCardsView
          learnedWords={progress.learnedWords}
          onToggleLearned={handleToggleLearnedWord}
        />
      )}

      {section === 'homework' && <HomeworkView />}
    </div>
  );
}
