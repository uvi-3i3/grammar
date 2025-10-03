import { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TopicView from './components/TopicView';
import LessonView from './components/LessonView';
import BottomNav from './components/BottomNav';
import Guide from './components/Guide';
import Achievements from './components/Achievements';
import Profile from './components/Profile';
import { topics } from './data/lessons';
import PlacementTest from './components/PlacementTest';
import { applyLevelToLesson, LEVELS } from './utils/leveling';

function App() {
  const [currentView, setCurrentView] = useState('dashboard'); // dashboard, topic, lesson, guide, achievements, profile, placement
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [userProgress, setUserProgress] = useState(() => {
    const saved = localStorage.getItem('grammarQuestProgress');
    return saved ? JSON.parse(saved) : {
      xp: 0,
      streak: 0,
      completedLessons: [],
      lastActiveDate: null,
      hearts: 5,
      heartsDate: null,
      level: LEVELS.easy,
      placementDone: false,
    };
  });

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('grammarQuestProgress', JSON.stringify(userProgress));
  }, [userProgress]);

  // Check and update streak, and reset hearts daily
  useEffect(() => {
    const today = new Date().toDateString();

    setUserProgress(prev => {
      const lastActive = prev.lastActiveDate;
      let next = { ...prev };

      if (lastActive) {
        const lastDate = new Date(lastActive);
        const diffDays = Math.floor((new Date(today) - new Date(lastDate.toDateString())) / (1000 * 60 * 60 * 24));
        if (diffDays > 1) {
          // Streak broken
          next.streak = 0;
          next.lastActiveDate = today;
        } else if (diffDays === 1) {
          // Continue streak
          next.streak = (next.streak || 0) + 1;
          next.lastActiveDate = today;
        }
      } else {
        next.lastActiveDate = today;
      }

      // Hearts daily reset
      if (!next.heartsDate || next.heartsDate !== today) {
        next.hearts = 5;
        next.heartsDate = today;
      } else if (typeof next.hearts !== 'number') {
        next.hearts = 5;
      }

      // Backfill new fields if missing
      if (!next.level) next.level = LEVELS.easy;
      if (typeof next.placementDone === 'undefined') next.placementDone = false;

      return next;
    });
  }, []);

  // Gate: if placement not completed, start at placement view
  useEffect(() => {
    const saved = localStorage.getItem('grammarQuestProgress');
    const parsed = saved ? JSON.parse(saved) : null;
    const placementDone = parsed ? parsed.placementDone : userProgress.placementDone;
    if (!placementDone) {
      setCurrentView('placement');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTopicClick = (topicId) => {
    const topic = topics.find(t => t.id === topicId);
    setSelectedTopic(topic);
    setCurrentView('topic');
  };

  const handleLessonClick = (lesson) => {
    if ((userProgress.hearts ?? 0) <= 0) {
      window.alert('You are out of hearts for today. Come back tomorrow or review the Guide!');
      return;
    }
    const level = userProgress.level || LEVELS.easy;
    setSelectedLesson(applyLevelToLesson(lesson, level, selectedTopic?.id));
    setCurrentView('lesson');
  };

  const loseHeart = () => {
    setUserProgress(prev => ({
      ...prev,
      hearts: Math.max(0, (prev.hearts ?? 5) - 1),
    }));
  };

  const handleLessonComplete = (earnedXP) => {
    const lessonId = `${selectedTopic.id}-${selectedLesson.id}`;
    
    setUserProgress(prev => ({
      ...prev,
      xp: prev.xp + earnedXP,
      completedLessons: prev.completedLessons.includes(lessonId) 
        ? prev.completedLessons 
        : [...prev.completedLessons, lessonId],
    }));

    // Return to topic view after completing lesson
    setTimeout(() => {
      setCurrentView('topic');
      setSelectedLesson(null);
    }, 2000);
  };

  const handlePlacementComplete = (level, analysis) => {
    setUserProgress(prev => ({
      ...prev,
      level: level || LEVELS.easy,
      placementDone: true,
      placementAnalysis: analysis || null,
    }));
    setCurrentView('dashboard');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedTopic(null);
    setSelectedLesson(null);
  };

  const handleBackToTopic = () => {
    setCurrentView('topic');
    setSelectedLesson(null);
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
    if (!['topic', 'lesson'].includes(view)) {
      setSelectedTopic(null);
      setSelectedLesson(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-20">
      <Header 
        userProgress={userProgress} 
        onBackClick={
          currentView === 'topic' ? handleBackToDashboard :
          currentView === 'lesson' ? handleBackToTopic :
          null
        }
      />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {currentView === 'placement' && (
          <PlacementTest onComplete={handlePlacementComplete} />
        )}

        {currentView === 'dashboard' && (
          <Dashboard 
            topics={topics}
            userProgress={userProgress}
            onTopicClick={handleTopicClick}
          />
        )}
        
        {currentView === 'topic' && selectedTopic && (
          <TopicView 
            topic={selectedTopic}
            userProgress={userProgress}
            onLessonClick={handleLessonClick}
          />
        )}
        
        {currentView === 'lesson' && selectedLesson && selectedTopic && (
          <LessonView 
            lesson={selectedLesson}
            topicId={selectedTopic.id}
            onComplete={handleLessonComplete}
            hearts={userProgress.hearts}
            onLoseHeart={loseHeart}
          />
        )}

        {currentView === 'guide' && (
          <Guide />
        )}

        {currentView === 'achievements' && (
          <Achievements userProgress={userProgress} />
        )}

        {currentView === 'profile' && (
          <Profile 
            userProgress={userProgress} 
            onRetakePlacement={() => setCurrentView('placement')} 
          />
        )}
      </main>

      {currentView !== 'lesson' && currentView !== 'placement' && (
        <BottomNav currentView={currentView} onNavigate={handleNavigate} />
      )}
    </div>
  );
}

export default App;
