// Utility functions to derive leveled question sets from existing lessons
import { challengeBank } from '../data/challenges';

export const LEVELS = {
  easy: 'easy',
  intermediate: 'intermediate',
  advanced: 'advanced',
};

export const levelLabel = (level) => {
  switch (level) {
    case LEVELS.advanced:
      return 'Advanced';
    case LEVELS.intermediate:
      return 'Intermediate';
    default:
      return 'Beginner';
  }
};

// If a lesson already contains explicit levels (lesson.levels), use those.
// Otherwise, derive leveled subsets based on question order and type.
// Optionally augment with challengeBank by topicId for intermediate/advanced.
export function getLeveledQuestions(lesson, level = LEVELS.easy, topicId = null) {
  if (!lesson) return [];
  // Prefer explicit levels if provided in data
  if (lesson.levels && lesson.levels[level] && Array.isArray(lesson.levels[level].questions)) {
    return lesson.levels[level].questions;
  }

  const base = Array.isArray(lesson.questions) ? lesson.questions.slice() : [];
  const total = base.length;
  if (total === 0) return [];

  // Heuristic: assume earlier questions are easier. Fill-blank is harder than MC.
  // Derive slices:
  const ensureMin = (n) => Math.min(total, Math.max(3, n));
  const topicChallenges = (challengeBank?.[topicId]?.[level]) || [];

  switch (level) {
    case LEVELS.easy: {
      const count = ensureMin(Math.round(total * 0.6));
      return base.slice(0, count);
    }
    case LEVELS.intermediate: {
      // Base + a couple of targeted challenges if present
      const extras = topicChallenges.slice(0, 2);
      return [...base, ...extras];
    }
    case LEVELS.advanced: {
      // Base + more advanced challenges
      const extras = topicChallenges.slice(0, 4);
      return [...base, ...extras];
    }
    default:
      return base;
  }
}

export function applyLevelToLesson(lesson, level = LEVELS.easy, topicId = null) {
  return {
    ...lesson,
    level,
    questions: getLeveledQuestions(lesson, level, topicId),
  };
}
