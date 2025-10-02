import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Star, Trophy, ArrowRight, Heart } from 'lucide-react';

function LessonView({ lesson, topicId, onComplete, hearts = 5, onLoseHeart }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [lessonComplete, setLessonComplete] = useState(false);

  const currentQuestion = lesson.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / lesson.questions.length) * 100;

  const handleMultipleChoiceAnswer = (index) => {
    if (showFeedback) return;
    
    setSelectedAnswer(index);
    const correct = index === currentQuestion.correct;
    setIsCorrect(correct);
    setShowFeedback(true);
    
    if (correct) {
      setScore(score + 1);
    } else {
      if (typeof onLoseHeart === 'function') onLoseHeart();
      const heartsAfter = (hearts ?? 5) - 1;
      if (heartsAfter <= 0) {
        // Out of hearts: end the lesson immediately with current score
        const earnedXP = (score) * 10;
        setLessonComplete(true);
        onComplete(earnedXP);
      }
    }
  };

  const handleFillBlankSubmit = () => {
    if (showFeedback || !userAnswer.trim()) return;
    
    const normalizedAnswer = userAnswer.trim().toLowerCase();
    const correct = currentQuestion.answer.some(ans => 
      ans.toLowerCase() === normalizedAnswer
    );
    
    setIsCorrect(correct);
    setShowFeedback(true);
    
    if (correct) {
      setScore(score + 1);
    } else {
      if (typeof onLoseHeart === 'function') onLoseHeart();
      const heartsAfter = (hearts ?? 5) - 1;
      if (heartsAfter <= 0) {
        const earnedXP = (score) * 10;
        setLessonComplete(true);
        onComplete(earnedXP);
      }
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < lesson.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setUserAnswer('');
      setShowFeedback(false);
      setIsCorrect(false);
    } else {
      // Lesson complete
      const earnedXP = score * 10;
      setLessonComplete(true);
      onComplete(earnedXP);
    }
  };

  if (lessonComplete) {
    const earnedXP = score * 10;
    const percentage = Math.round((score / lesson.questions.length) * 100);

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto"
      >
        <div className="card text-center space-y-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <Trophy className="w-24 h-24 text-yellow-500 mx-auto" />
          </motion.div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Lesson Complete! 🎉
            </h2>
            <p className="text-lg text-gray-600">
              Great job on completing "{lesson.title}"
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 py-6">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary-600">{score}</div>
              <div className="text-sm text-gray-600">Correct</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-yellow-600">+{earnedXP}</div>
              <div className="text-sm text-gray-600">XP Earned</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-purple-600">{percentage}%</div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </div>
          </div>

          <div className="pt-4">
            <div className="text-sm text-gray-600 mb-2">Lesson Performance</div>
            <div className="progress-bar h-4">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Progress Bar */}
      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700">
            Question {currentQuestionIndex + 1} of {lesson.questions.length}
          </span>
          <span className="text-sm font-semibold text-primary-600">
            Score: {score}/{lesson.questions.length}
          </span>
        </div>
        <div className="progress-bar">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        {/* Hearts */}
        <div className="flex items-center gap-2 mt-3">
          <div className="flex -space-x-1">
            {Array.from({ length: Math.max(0, Math.min(5, hearts)) }).map((_, i) => (
              <div key={i} className="w-7 h-7 rounded-full bg-red-50 border border-red-200 flex items-center justify-center">
                <Heart className="w-4 h-4 text-red-500" />
              </div>
            ))}
          </div>
          <span className="text-sm text-gray-600">{hearts} {hearts === 1 ? 'heart' : 'hearts'} remaining</span>
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="card"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            {currentQuestion.question}
          </h3>

          {/* Multiple Choice Questions */}
          {currentQuestion.type === 'multiple-choice' && (
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrectAnswer = index === currentQuestion.correct;
                const showAsCorrect = showFeedback && isCorrectAnswer;
                const showAsWrong = showFeedback && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    whileHover={!showFeedback ? { scale: 1.02 } : {}}
                    whileTap={!showFeedback ? { scale: 0.98 } : {}}
                    onClick={() => handleMultipleChoiceAnswer(index)}
                    disabled={showFeedback}
                    className={`w-full p-4 rounded-xl border-2 text-left font-medium transition-all ${
                      showAsCorrect
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : showAsWrong
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : isSelected
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-300 hover:border-primary-400 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showAsCorrect && <Check className="w-6 h-6" />}
                      {showAsWrong && <X className="w-6 h-6" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          )}

          {/* Fill in the Blank Questions */}
          {currentQuestion.type === 'fill-blank' && (
            <div className="space-y-4">
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleFillBlankSubmit()}
                placeholder="Type your answer here..."
                disabled={showFeedback}
                className={`w-full p-4 rounded-xl border-2 text-lg font-medium transition-all ${
                  showFeedback
                    ? isCorrect
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-300 focus:border-primary-500 focus:outline-none'
                }`}
              />
              
              {!showFeedback && (
                <button
                  onClick={handleFillBlankSubmit}
                  disabled={!userAnswer.trim()}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Answer
                </button>
              )}
            </div>
          )}

          {/* Feedback Section */}
          <AnimatePresence>
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`mt-6 p-4 rounded-xl ${
                  isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isCorrect ? 'bg-green-500' : 'bg-red-500'
                  }`}>
                    {isCorrect ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <X className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-bold mb-2 ${
                      isCorrect ? 'text-green-800' : 'text-red-800'
                    }`}>
                      {isCorrect ? 'Correct! 🎉' : 'Not quite right'}
                    </h4>
                    <p className={isCorrect ? 'text-green-700' : 'text-red-700'}>
                      {currentQuestion.explanation}
                    </p>
                    {!isCorrect && currentQuestion.type === 'fill-blank' && (
                      <p className="text-red-600 mt-2 text-sm">
                        Possible answers: {currentQuestion.answer.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Next Button */}
          {showFeedback && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={handleNext}
              className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
            >
              {currentQuestionIndex < lesson.questions.length - 1 ? (
                <>
                  Next Question
                  <ArrowRight className="w-5 h-5" />
                </>
              ) : (
                <>
                  Complete Lesson
                  <Star className="w-5 h-5" />
                </>
              )}
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default LessonView;
