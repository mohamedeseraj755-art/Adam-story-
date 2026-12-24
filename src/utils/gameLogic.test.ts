import test from 'node:test';
import assert from 'node:assert/strict';
import {
  storyPages,
  surahsList,
  cardQuestionsData,
  orderItemsMaster,
  quizQuestions,
  memoryPairsMaster,
  khalifahCards,
  shieldDistractions,
  speakerRounds,
  humilityPairsMaster,
  conveyorCards,
  duaBlocksMaster,
  vocabCards,
  homeworkItems,
  gamesList,
} from '../data/storyData';
import {
  DEFAULT_PROGRESS,
  awardStarOnce,
  checkDuaStep,
  checkStoryOrderStep,
  clampFontScale,
  isPairMatch,
  markGameCompleted,
  moveLanternLane,
  normalizeChildName,
  shuffleArray,
} from './gameLogic';

test('exact story dataset counts match requirements', () => {
  assert.equal(storyPages.length, 12);
  assert.equal(surahsList.length, 7);
  assert.deepEqual(Object.keys(cardQuestionsData).map(Number), [8, 9, 10, 11, 12]);
  for (const page of [8, 9, 10, 11, 12]) {
    assert.equal(cardQuestionsData[page].length, 2);
  }
  assert.equal(orderItemsMaster.length, 6);
  assert.equal(quizQuestions.length, 15);
  assert.equal(memoryPairsMaster.length, 16);
  assert.equal(khalifahCards.length, 6);
  assert.equal(shieldDistractions.length, 6);
  assert.equal(speakerRounds.length, 3);
  assert.equal(humilityPairsMaster.length, 8);
  assert.equal(conveyorCards.length, 8);
  assert.equal(duaBlocksMaster.length, 5);
  assert.equal(vocabCards.length, 14);
  assert.equal(homeworkItems.length, 5);
  assert.equal(gamesList.length, 10);
});

test('all 0-based correct indices are in range and match expected facts', () => {
  for (const q of quizQuestions) {
    assert.ok(q.correct >= 0 && q.correct < q.options.length);
  }
  // Verify key 0-based correct answers
  assert.equal(quizQuestions[0].options[quizQuestions[0].correct], 'Prophet Adam (AS)');
  assert.equal(quizQuestions[3].options[quizQuestions[3].correct], 'Clay (Tin)');
  assert.equal(quizQuestions[5].options[quizQuestions[5].correct], '7 places');
  assert.equal(quizQuestions[7].options[quizQuestions[7].correct], 'Because of his arrogance (Kibr)');
  assert.equal(cardQuestionsData[8][0].options[cardQuestionsData[8][0].correct], 'Iblis, their enemy');
  assert.equal(cardQuestionsData[9][0].options[cardQuestionsData[9][0].correct], 'Do not even go near it');
  assert.equal(cardQuestionsData[10][1].options[cardQuestionsData[10][1].correct], 'Leaves from Paradise');
  assert.equal(cardQuestionsData[11][1].options[cardQuestionsData[11][1].correct], 'The Most Forgiving and the Most Merciful');
  assert.equal(cardQuestionsData[12][0].options[cardQuestionsData[12][0].correct], 'On Earth');
});

test('story order and dua sequence validators work correctly', () => {
  assert.equal(checkStoryOrderStep(0, 1), true);
  assert.equal(checkStoryOrderStep(0, 2), false);
  assert.equal(checkStoryOrderStep(5, 6), true);

  assert.equal(checkDuaStep(0, 0), true);
  assert.equal(checkDuaStep(0, 1), false);
  assert.equal(checkDuaStep(4, 4), true);
});

test('memory pair matching ignores identical card index', () => {
  assert.equal(isPairMatch({ pairId: 2, index: 0 }, { pairId: 2, index: 0 }), false);
  assert.equal(isPairMatch({ pairId: 2, index: 0 }, { pairId: 2, index: 5 }), true);
  assert.equal(isPairMatch({ pairId: 2, index: 0 }, { pairId: 3, index: 5 }), false);
});

test('lantern lane movement stays clamped between 0 and 3', () => {
  assert.equal(moveLanternLane(0, -1), 0);
  assert.equal(moveLanternLane(1, 1), 2);
  assert.equal(moveLanternLane(3, 1), 3);
});

test('star awarding is idempotent per activity and rewards games properly', () => {
  const first = awardStarOnce(DEFAULT_PROGRESS, 'page-1-surahs', 2);
  assert.equal(first.awarded, true);
  assert.equal(first.next.stars, 2);

  const second = awardStarOnce(first.next, 'page-1-surahs', 2);
  assert.equal(second.awarded, false);
  assert.equal(second.next.stars, 2);

  const game1 = markGameCompleted(second.next, 1, 3);
  assert.equal(game1.firstTime, true);
  assert.equal(game1.next.stars, 5);

  const game1Repeat = markGameCompleted(game1.next, 1, 3);
  assert.equal(game1Repeat.firstTime, false);
  assert.equal(game1Repeat.next.stars, 6);
});

test('font scale clamping, shuffle preservation, and name normalization', () => {
  assert.equal(clampFontScale(-5), -1);
  assert.equal(clampFontScale(9), 3);
  assert.equal(normalizeChildName('   Amina   Sara  '), 'Amina Sara');

  const src = [1, 2, 3, 4, 5, 6];
  const shuffled = shuffleArray(src, () => 0.3);
  assert.equal(shuffled.length, src.length);
  assert.deepEqual([...shuffled].sort((a, b) => a - b), src);
});
