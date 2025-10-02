import { Trophy, Flame, Star, ArrowLeft, Heart } from 'lucide-react';

function Header({ userProgress, onBackClick }) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {onBackClick && (
              <button
                onClick={onBackClick}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Go back"
              >
                <ArrowLeft className="w-6 h-6 text-gray-700" />
              </button>
            )}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl">📚</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent">
                Grammar Quest
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Hearts */}
            <div className="flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full">
              <Heart className="w-5 h-5 text-red-500" />
              <span className="font-bold text-red-600">{userProgress.hearts ?? 5}</span>
            </div>
            {/* Streak */}
            <div className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="font-bold text-orange-600">{userProgress.streak}</span>
            </div>

            {/* XP */}
            <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-full">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="font-bold text-yellow-600">{userProgress.xp} XP</span>
            </div>

            {/* Completed Lessons */}
            <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full">
              <Trophy className="w-5 h-5 text-purple-500" />
              <span className="font-bold text-purple-600">{userProgress.completedLessons.length}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
