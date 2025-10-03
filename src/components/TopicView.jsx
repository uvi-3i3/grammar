import { motion } from 'framer-motion';
import { Play, CheckCircle2, Lock } from 'lucide-react';
import { lessonsData } from '../data/lessons';
import { getLeveledQuestions, LEVELS, levelLabel } from '../utils/leveling';

function TopicView({ topic, userProgress, onLessonClick }) {
  const lessons = lessonsData[topic.id] || [];
  const currentLevel = userProgress.level || LEVELS.easy;
  const recommendedSet = new Set(userProgress?.placementAnalysis?.weakest || []);
  const sortedLessons = lessons.slice().sort((a, b) => {
    const ao = typeof a.order === 'number' ? a.order : a.id;
    const bo = typeof b.order === 'number' ? b.order : b.id;
    return ao - bo;
  });

  const isLessonCompleted = (lessonId) => {
    const fullLessonId = `${topic.id}-${lessonId}`;
    return userProgress.completedLessons.includes(fullLessonId);
  };

  const isLessonUnlocked = (index) => {
    // First lesson is always unlocked
    if (index === 0) return true;
    // Others unlock when previous is completed
    return isLessonCompleted(sortedLessons[index - 1].id);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <div className="space-y-8">
      {/* Topic Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center gap-6">
          <div className={`w-20 h-20 bg-gradient-to-br ${topic.color} rounded-3xl flex items-center justify-center text-4xl shadow-lg`}>
            {topic.icon}
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {topic.title}
            </h2>
            <p className="text-gray-600">
              {topic.description}
            </p>
            <div className="mt-2">
              <span className="inline-block text-xs font-semibold bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                Current level: {levelLabel(currentLevel)}
              </span>
              {recommendedSet.has(topic.id) && (
                <span className="inline-block text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-200 ml-2">
                  Recommended
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Topic Progress */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600">Your Progress</span>
            <span className="font-semibold text-primary-600">
              {userProgress.completedLessons.filter(id => id.startsWith(topic.id)).length} / {sortedLessons.length} lessons
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: `${(userProgress.completedLessons.filter(id => id.startsWith(topic.id)).length / Math.max(1, sortedLessons.length)) * 100}%` 
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Lessons List */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-800">Lessons</h3>
          <span className="text-xs text-gray-500">Showing questions for {levelLabel(currentLevel)}</span>
        </div>
        
        <div className="grid gap-4">
          {sortedLessons.map((lesson, index) => {
            const unlocked = isLessonUnlocked(index);
            const completed = isLessonCompleted(lesson.id);
            const qCount = getLeveledQuestions(lesson, currentLevel, topic.id).length;

            return (
              <motion.div
                key={lesson.id}
                variants={item}
                whileHover={unlocked ? { scale: 1.02 } : {}}
                whileTap={unlocked ? { scale: 0.98 } : {}}
              >
                <button
                  onClick={() => unlocked && onLessonClick(lesson)}
                  disabled={!unlocked}
                  className={`card w-full text-left transition-all ${
                    unlocked 
                      ? 'hover:shadow-xl cursor-pointer' 
                      : 'opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Lesson Number/Status */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${
                      completed 
                        ? 'bg-green-100 text-green-600' 
                        : unlocked
                        ? `bg-gradient-to-br ${topic.color} text-white`
                        : 'bg-gray-200 text-gray-400'
                    }`}>
                      {completed ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : unlocked ? (
                        <Play className="w-6 h-6" />
                      ) : (
                        <Lock className="w-6 h-6" />
                      )}
                    </div>

                    {/* Lesson Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-lg font-bold text-gray-800">
                          {lesson.title}
                        </h4>
                        {completed && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                            Completed
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {lesson.description}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        {qCount} questions • {qCount * 10} XP
                      </p>
                    </div>

                    {/* Arrow indicator */}
                    {unlocked && (
                      <div className="text-gray-400">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

export default TopicView;
