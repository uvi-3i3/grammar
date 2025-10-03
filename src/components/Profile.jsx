import { User, Star, Flame, Heart, BookOpen } from 'lucide-react';
import { levelLabel } from '../utils/leveling';

export default function Profile({ userProgress, onRetakePlacement }) {
  const { xp = 0, streak = 0, hearts = 5, lastActiveDate, level } = userProgress || {};

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="card bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow">
            <User className="w-8 h-8 text-gray-700" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Your Profile</h2>
            <p className="text-gray-600 text-sm">Track your learning progress and stats.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-50 border border-yellow-200 flex items-center justify-center">
            <Star className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <div className="text-sm text-gray-500">Total XP</div>
            <div className="text-xl font-bold text-gray-800">{xp}</div>
          </div>
        </div>

        <div className="card flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center">
            <Flame className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <div className="text-sm text-gray-500">Day Streak</div>
            <div className="text-xl font-bold text-gray-800">{streak}</div>
          </div>
        </div>

        <div className="card flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center">
            <Heart className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <div className="text-sm text-gray-500">Hearts</div>
            <div className="text-xl font-bold text-gray-800">{hearts}/5</div>
          </div>
        </div>
      </div>

      {/* Current Level */}
      <div className="card flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-50 border border-primary-200 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <div className="text-sm text-gray-500">Learning Level</div>
            <div className="text-xl font-bold text-gray-800">{levelLabel(level)}</div>
          </div>
        </div>
        {typeof onRetakePlacement === 'function' && (
          <button onClick={onRetakePlacement} className="btn-primary">
            Retake Placement Test
          </button>
        )}
      </div>

      <div className="card">
        <h3 className="font-bold text-gray-800 mb-2">Activity</h3>
        <p className="text-sm text-gray-600">Last active: {lastActiveDate || '—'}</p>
        <p className="text-sm text-gray-500 mt-2">Keep your streak by completing at least one lesson each day.</p>
      </div>
    </div>
  );
}
