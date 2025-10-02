import { Medal, Star, Flame, BookOpen, CheckCircle2 } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    id: 'first-lesson',
    title: 'First Steps',
    desc: 'Complete your first lesson',
    icon: BookOpen,
    color: 'text-blue-600',
    isUnlocked: ({ completedLessons }) => completedLessons >= 1,
  },
  {
    id: 'three-lessons',
    title: 'On a Roll',
    desc: 'Complete 3 lessons',
    icon: BookOpen,
    color: 'text-indigo-600',
    isUnlocked: ({ completedLessons }) => completedLessons >= 3,
  },
  {
    id: 'ten-lessons',
    title: 'Grammar Guru',
    desc: 'Complete 10 lessons',
    icon: Medal,
    color: 'text-purple-600',
    isUnlocked: ({ completedLessons }) => completedLessons >= 10,
  },
  {
    id: 'streak-3',
    title: 'Streak Starter',
    desc: 'Maintain a 3-day streak',
    icon: Flame,
    color: 'text-orange-600',
    isUnlocked: ({ streak }) => streak >= 3,
  },
  {
    id: 'xp-100',
    title: 'XP Collector',
    desc: 'Earn 100 XP',
    icon: Star,
    color: 'text-yellow-600',
    isUnlocked: ({ xp }) => xp >= 100,
  },
  {
    id: 'xp-500',
    title: 'XP Master',
    desc: 'Earn 500 XP',
    icon: Star,
    color: 'text-yellow-600',
    isUnlocked: ({ xp }) => xp >= 500,
  },
];

export default function Achievements({ userProgress }) {
  const stats = {
    xp: userProgress.xp || 0,
    streak: userProgress.streak || 0,
    completedLessons: (userProgress.completedLessons || []).length,
  };

  return (
    <div className="space-y-6">
      <div className="card bg-gradient-to-br from-yellow-50 to-amber-50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow">
            <Medal className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Achievements</h2>
            <p className="text-gray-600">Keep learning to unlock more badges.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACHIEVEMENTS.map((a) => {
          const Icon = a.icon;
          const unlocked = a.isUnlocked(stats);
          return (
            <div key={a.id} className={`card relative ${unlocked ? '' : 'opacity-60'}`}>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center border ${unlocked ? 'border-green-200' : 'border-gray-200'}`}>
                  <Icon className={`w-6 h-6 ${a.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-800">{a.title}</h3>
                    {unlocked && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{a.desc}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
