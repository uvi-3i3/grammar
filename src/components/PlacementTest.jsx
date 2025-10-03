import { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Check, X, ArrowRight } from 'lucide-react';
import { placementQuestions } from '../data/placement';
import { LEVELS, levelLabel } from '../utils/leveling';

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickQuestions() {
  const easy = placementQuestions.filter(q => q.difficulty === 'easy');
  const mid = placementQuestions.filter(q => q.difficulty === 'intermediate');
  const hard = placementQuestions.filter(q => q.difficulty === 'advanced');

  const sample = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));

  // Aim for 18 questions: 6 each; fallback gracefully if fewer exist
  const selected = [
    ...sample(easy, 6),
    ...sample(mid, 6),
    ...sample(hard, 6),
  ];
  return shuffle(selected);
}

export default function PlacementTest({ onComplete }) {
  const questions = useMemo(pickQuestions, []);
  const [idx, setIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [done, setDone] = useState(false);

  const [correctByDiff, setCorrectByDiff] = useState({ easy: 0, intermediate: 0, advanced: 0 });
  const [totalByDiff, setTotalByDiff] = useState({ easy: 0, intermediate: 0, advanced: 0 });
  const [correctByTopic, setCorrectByTopic] = useState({});
  const [totalByTopic, setTotalByTopic] = useState({});

  const q = questions[idx];
  const progress = Math.round(((idx + 1) / questions.length) * 100);

  // Initialize totals when questions are picked
  useEffect(() => {
    const totals = { easy: 0, intermediate: 0, advanced: 0 };
    for (const item of questions) totals[item.difficulty]++;
    setTotalByDiff(totals);

    const topicTotals = {};
    for (const item of questions) {
      topicTotals[item.topic] = (topicTotals[item.topic] || 0) + 1;
    }
    setTotalByTopic(topicTotals);
  }, [questions]);

  const handleMultipleChoice = (i) => {
    if (showFeedback) return;
    setSelectedAnswer(i);
    const correct = i === q.correct;
    setIsCorrect(correct);
    setShowFeedback(true);
    if (correct) {
      setCorrectByDiff(prev => ({ ...prev, [q.difficulty]: prev[q.difficulty] + 1 }));
      setCorrectByTopic(prev => ({ ...prev, [q.topic]: (prev[q.topic] || 0) + 1 }));
    }
  };

  const handleFillBlank = () => {
    if (showFeedback || !userAnswer.trim()) return;
    const normalized = userAnswer.trim().toLowerCase();
    const correct = (q.answer || []).some(ans => ans.toLowerCase() === normalized);
    setIsCorrect(correct);
    setShowFeedback(true);
    if (correct) {
      setCorrectByDiff(prev => ({ ...prev, [q.difficulty]: prev[q.difficulty] + 1 }));
      setCorrectByTopic(prev => ({ ...prev, [q.topic]: (prev[q.topic] || 0) + 1 }));
    }
  };

  const next = () => {
    if (idx < questions.length - 1) {
      setIdx(idx + 1);
      setSelectedAnswer(null);
      setUserAnswer('');
      setShowFeedback(false);
      setIsCorrect(false);
    } else {
      setDone(true);
    }
  };

  const computeLevel = () => {
    const easyAcc = totalByDiff.easy ? correctByDiff.easy / totalByDiff.easy : 0;
    const midAcc = totalByDiff.intermediate ? correctByDiff.intermediate / totalByDiff.intermediate : 0;
    const hardAcc = totalByDiff.advanced ? correctByDiff.advanced / totalByDiff.advanced : 0;
    const totalCorrect = correctByDiff.easy + correctByDiff.intermediate + correctByDiff.advanced;
    const total = (totalByDiff.easy + totalByDiff.intermediate + totalByDiff.advanced) || 1;
    const overall = totalCorrect / total;

    if (hardAcc >= 0.7 && overall >= 0.7) return LEVELS.advanced;
    if (midAcc >= 0.6 && overall >= 0.6) return LEVELS.intermediate;
    return LEVELS.easy;
  };

  const topicLabels = {
    'parts-of-speech': 'Parts of Speech',
    'punctuation': 'Punctuation',
    'vocabulary': 'Vocabulary',
    'sentences': 'Sentence Structure',
    'tenses': 'Verb Tenses',
  };

  const computeAnalysis = () => {
    // Build topic stats with accuracy
    const topicStats = Object.keys(totalByTopic).reduce((acc, topic) => {
      const total = totalByTopic[topic] || 0;
      const correct = correctByTopic[topic] || 0;
      const accuracy = total ? correct / total : 0;
      acc[topic] = { total, correct, accuracy };
      return acc;
    }, {});

    // Weak areas: accuracy < 0.6, or the two worst topics
    const sorted = Object.entries(topicStats).sort((a, b) => a[1].accuracy - b[1].accuracy);
    const weakList = sorted.filter(([, s]) => s.accuracy < 0.6).map(([t]) => t);
    const weakest = weakList.length > 0 ? weakList : sorted.slice(0, Math.min(2, sorted.length)).map(([t]) => t);

    return {
      topicStats,
      weakest,
    };
  };

  if (done) {
    const level = computeLevel();
    const totals = totalByDiff;
    const corrects = correctByDiff;
    const analysis = computeAnalysis();

    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl mx-auto">
        <div className="card text-center space-y-6">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto" />
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Placement Complete</h2>
            <p className="text-gray-600">We recommend starting at: <b>{levelLabel(level)}</b></p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <div className="text-xs text-gray-500">Beginner</div>
              <div className="text-lg font-bold text-primary-600">{corrects.easy}/{totals.easy}</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-gray-500">Intermediate</div>
              <div className="text-lg font-bold text-blue-600">{corrects.intermediate}/{totals.intermediate}</div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-gray-500">Advanced</div>
              <div className="text-lg font-bold text-purple-600">{corrects.advanced}/{totals.advanced}</div>
            </div>
          </div>

          {/* Focus Summary */}
          <div className="text-left">
            <div className="text-sm text-gray-600 mb-2">Focus areas</div>
            <ul className="space-y-1">
              {analysis.weakest.map((topic) => {
                const s = analysis.topicStats[topic];
                const percent = Math.round((s.accuracy || 0) * 100);
                return (
                  <li key={topic} className="flex items-center justify-between text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
                    <span className="font-medium text-gray-800">{topicLabels[topic] || topic}</span>
                    <span className="text-gray-600">{s.correct}/{s.total} • {percent}%</span>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-gray-500 mt-2">We'll recommend these topics next to better match your needs.</p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => typeof onComplete === 'function' && onComplete(level, { correctByDiff, totalByDiff, topicStats: analysis.topicStats, weakest: analysis.weakest })}
              className="btn-primary w-full"
            >
              Start at {levelLabel(level)}
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700">Question {idx + 1} of {questions.length}</span>
          <span className="text-sm text-gray-600">Placement Test</span>
        </div>
        <div className="progress-bar">
          <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="card">
          <div className="text-xs uppercase tracking-wide text-gray-500 mb-2">{q.topic.replace(/-/g, ' ')} • {q.difficulty}</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">{q.question}</h3>

          {q.type === 'multiple-choice' && (
            <div className="space-y-3">
              {q.options.map((opt, i) => {
                const showAsCorrect = showFeedback && i === q.correct;
                const showAsWrong = showFeedback && i === selectedAnswer && i !== q.correct;
                return (
                  <motion.button
                    key={i}
                    whileHover={!showFeedback ? { scale: 1.02 } : {}}
                    whileTap={!showFeedback ? { scale: 0.98 } : {}}
                    onClick={() => handleMultipleChoice(i)}
                    disabled={showFeedback}
                    className={`w-full p-4 rounded-xl border-2 text-left font-medium transition-all ${
                      showAsCorrect ? 'border-green-500 bg-green-50 text-green-700' :
                      showAsWrong ? 'border-red-500 bg-red-50 text-red-700' :
                      selectedAnswer === i ? 'border-primary-500 bg-primary-50 text-primary-700' :
                      'border-gray-300 hover:border-primary-400 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{opt}</span>
                      {showAsCorrect && <Check className="w-6 h-6" />}
                      {showAsWrong && <X className="w-6 h-6" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          )}

          {q.type === 'fill-blank' && (
            <div className="space-y-4">
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleFillBlank()}
                placeholder="Type your answer..."
                disabled={showFeedback}
                className={`w-full p-4 rounded-xl border-2 text-lg font-medium transition-all ${
                  showFeedback ? (isCorrect ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-500 bg-red-50 text-red-700') : 'border-gray-300 focus:border-primary-500 focus:outline-none'
                }`}
              />
              {!showFeedback && (
                <button onClick={handleFillBlank} disabled={!userAnswer.trim()} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
                  Submit Answer
                </button>
              )}
            </div>
          )}

          {/* Feedback */}
          <AnimatePresence>
            {showFeedback && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className={`mt-6 p-4 rounded-xl ${isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isCorrect ? 'bg-green-500' : 'bg-red-500'}`}>
                    {isCorrect ? <Check className="w-5 h-5 text-white" /> : <X className="w-5 h-5 text-white" />}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-bold mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>{isCorrect ? 'Correct! 🎉' : 'Not quite'}</h4>
                    <p className={isCorrect ? 'text-green-700' : 'text-red-700'}>{q.explanation}</p>
                    {!isCorrect && q.type === 'fill-blank' && (
                      <p className="text-red-600 mt-2 text-sm">Accepted answers: {(q.answer || []).join(', ')}</p>
                    )}
                  </div>
                </div>
                <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={next} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
                  {idx < questions.length - 1 ? 'Next' : 'See Result'}
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
