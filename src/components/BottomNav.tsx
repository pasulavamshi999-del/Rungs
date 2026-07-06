import { Sun, PenLine, BarChart3, Settings } from 'lucide-react';

export type TabType = 'today' | 'log' | 'progress' | 'settings';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs: { id: TabType; label: string; icon: typeof Sun }[] = [
    { id: 'today', label: 'Today', icon: Sun },
    { id: 'log', label: 'Log', icon: PenLine },
    { id: 'progress', label: 'Progress', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-ink-900/95 backdrop-blur border-t border-ink-600 pb-safe z-40">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`tab-item flex-1 ${isActive ? 'tab-item-active' : ''}`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'text-brass-400' : 'text-gray-500'}`} />
                <span className={`text-xs font-mono ${isActive ? 'text-brass-400' : 'text-gray-500'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
