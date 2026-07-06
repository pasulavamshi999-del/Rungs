import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { useAppData } from './hooks/useAppData';
import { Onboarding } from './components/Onboarding';
import { Auth } from './components/Auth';
import { Tutorial } from './components/Tutorial';
import { TodayTab } from './components/TodayTab';
import { LogTab } from './components/LogTab';
import { ProgressTab } from './components/ProgressTab';
import { SettingsTab } from './components/SettingsTab';
import { BottomNav, TabType } from './components/BottomNav';
import { DEFAULT_APP_DATA } from './types';
import { Loader2 } from 'lucide-react';

type AppScreen = 'loading' | 'auth' | 'onboarding' | 'main';

export type LogType = 'calisthenics' | 'workout' | 'sport' | 'nutrition' | 'mobility' | null;
export type SportType = 'boxing' | 'wrestling' | 'martial_arts' | null;

interface LogNavigation {
  type: LogType;
  sport?: SportType;
}

function App() {
  const { data, updateData, isLoading, authMode, isAuthenticated, signOut } = useAppData();
  const [screen, setScreen] = useState<AppScreen>('loading');
  const [activeTab, setActiveTab] = useState<TabType>('today');
  const [showAuth, setShowAuth] = useState(false);
  const [initialLog, setInitialLog] = useState<LogNavigation>({ type: null });
  const [showTutorial, setShowTutorial] = useState(false);
  const [replayFromSettings, setReplayFromSettings] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      if (!data.onboarding) {
        setScreen('onboarding');
      } else {
        setScreen('main');
        // Show tutorial if first time and not seen
        if (!data.tutorialSeen && !replayFromSettings) {
          setShowTutorial(true);
        }
      }
    }
  }, [isLoading, data.onboarding, data.tutorialSeen, replayFromSettings]);

  const handleOnboardingComplete = async (onboardingData: typeof data.onboarding) => {
    await updateData({ onboarding: onboardingData });
    setScreen('main');
    // Show tutorial after onboarding
    setShowTutorial(true);
  };

  const handleTutorialComplete = async () => {
    await updateData({ tutorialSeen: true });
    setShowTutorial(false);
    setReplayFromSettings(false);
  };

  const handleTutorialSkip = async () => {
    await updateData({ tutorialSeen: true });
    setShowTutorial(false);
    setReplayFromSettings(false);
  };

  const handleReplayOnboarding = async () => {
    setScreen('onboarding');
  };

  const handleReplayTutorial = () => {
    setReplayFromSettings(true);
    setShowTutorial(true);
  };

  const handleSkipAuth = () => {
    setShowAuth(false);
  };

  const handleNavigateToLog = (logType: LogType, sport?: SportType) => {
    setInitialLog({ type: logType, sport });
    setActiveTab('log');
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    if (tab !== 'log') {
      setInitialLog({ type: null });
    }
  };

  if (screen === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-brass-400 animate-spin" />
      </div>
    );
  }

  if (showAuth) {
    return <Auth onSkip={handleSkipAuth} />;
  }

  if (screen === 'onboarding') {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen pb-[80px]">
      {showTutorial && (
        <Tutorial
          data={data}
          onComplete={handleTutorialComplete}
          onSkip={handleTutorialSkip}
        />
      )}
      {activeTab === 'today' && (
        <TodayTab data={data} updateData={updateData} onNavigateToLog={handleNavigateToLog} />
      )}
      {activeTab === 'log' && (
        <LogTab data={data} updateData={updateData} initialType={initialLog.type} initialSport={initialLog.sport} />
      )}
      {activeTab === 'progress' && <ProgressTab data={data} updateData={updateData} />}
      {activeTab === 'settings' && (
        <SettingsTab
          data={data}
          updateData={updateData}
          authMode={authMode}
          isAuthenticated={isAuthenticated}
          signOut={signOut}
          onReplayOnboarding={handleReplayOnboarding}
          onReplayTutorial={handleReplayTutorial}
        />
      )}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}

export default App;
