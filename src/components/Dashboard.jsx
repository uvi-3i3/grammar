import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { lessonsData } from '../data/lessons';
import { levelLabel } from '../utils/leveling';

function Dashboard({ topics, userProgress, onTopicClick }) {
  const getTopicProgress = (topicId) => {
    const topicLessons = lessonsData[topicId] || [];
    const completed = userProgress.completedLessons.filter(lessonId => 
      lessonId.startsWith(topicId)
    ).length;
    return {
      completed,
      total: topicLessons.length,
      percentage: topicLessons.length > 0 ? (completed / topicLessons.length) * 100 : 0
    };
  };

  const recommended = (userProgress?.placementAnalysis?.weakest || []);
  const recommendedSet = new Set(recommended);
  const sortedTopics = topics.slice().sort((a, b) => {
    const aRec = recommendedSet.has(a.id) ? 0 : 1;
    const bRec = recommendedSet.has(b.id) ? 0 : 1;
    if (aRec !== bRec) return aRec - bRec;
    return a.title.localeCompare(b.title);
  });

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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl font-bold text-gray-800">
          Welcome to Grammar Quest! 🎓
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Master the fundamentals of English grammar through interactive lessons. 
          Choose a topic below to begin your learning journey!
        </p>
        {userProgress?.placementDone && (
          <div className="flex items-center justify-center">
            <span className="text-xs font-semibold bg-primary-100 text-primary-700 px-3 py-1 rounded-full">Level: {levelLabel(userProgress.level)}</span>
          </div>
        )}
      </motion.div>

      {/* Recommended Focus */}
      {recommended.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Recommended focus</h3>
              <p className="text-sm text-gray-600">Based on your placement test, we suggest starting with these topics.</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {recommended.map((topicId) => {
              const t = topics.find(tt => tt.id === topicId);
              if (!t) return null;
              return (
                <button key={topicId} onClick={() => onTopicClick(topicId)} className="px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100">
                  {t.title}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Progress Overview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="card text-center"
      >
        <div className="grid grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold text-primary-600">{userProgress.xp}</div>
            <div className="text-sm text-gray-600 mt-1">Total XP</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-600">{userProgress.streak}</div>
            <div className="text-sm text-gray-600 mt-1">Day Streak</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-600">{userProgress.completedLessons.length}</div>
            <div className="text-sm text-gray-600 mt-1">Lessons Completed</div>
          </div>
        </div>
      </motion.div>

      {/* Topics Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {sortedTopics.map((topic) => {
          const progress = getTopicProgress(topic.id);
          
          return (
            <motion.div
              key={topic.id}
              variants={item}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                onClick={() => onTopicClick(topic.id)}
                className="card w-full text-left hover:shadow-2xl transition-shadow"
              >
                {/* Topic Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${topic.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg`}>
                    {topic.icon}
                  </div>
                  {progress.completed === progress.total && progress.total > 0 && (
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  )}
                </div>

                {/* Topic Info */}
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {topic.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {topic.description}
                </p>
                {recommendedSet.has(topic.id) && (
                  <span className="inline-block mb-3 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-200">Recommended</span>
                )}

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-gray-600">
                      <BookOpen className="w-4 h-4" />
                      {progress.completed} / {progress.total} lessons
                    </span>
                    <span className="font-semibold text-primary-600">
                      {Math.round(progress.percentage)}%
                    </span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress.percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                  </div>
                </div>
              </button>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default Dashboard;
