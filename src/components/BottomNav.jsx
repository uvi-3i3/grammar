import { Home, BookOpen, Medal, User } from 'lucide-react';

function BottomNav({ currentView, onNavigate }) {
  const tabs = [
    { id: 'dashboard', label: 'Learn', icon: Home },
    { id: 'guide', label: 'Guide', icon: BookOpen },
    { id: 'achievements', label: 'Achievements', icon: Medal },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
      <div className="bg-white/80 backdrop-blur-md shadow-lg rounded-2xl border border-gray-200 px-3 py-2 flex gap-1">
        {tabs.map(({ id, label, icon: Icon }) => {
          const active = currentView === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                active
                  ? 'bg-primary-100 text-primary-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'text-primary-600' : 'text-gray-500'}`} />
              <span className="hidden sm:inline text-sm">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
