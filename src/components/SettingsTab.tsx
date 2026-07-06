import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { AppData, DEFAULT_APP_DATA } from '../types';
import {
  Settings,
  User,
  Target,
  Trash2,
  RefreshCw,
  LogOut,
  LogIn,
  ChevronRight,
  AlertTriangle,
  X,
  BookOpen,
} from 'lucide-react';

interface SettingsTabProps {
  data: AppData;
  updateData: (updates: Partial<AppData>) => Promise<void>;
  authMode: 'supabase' | 'local';
  isAuthenticated: boolean;
  signOut: () => Promise<void>;
  onReplayOnboarding: () => void;
  onReplayTutorial: () => void;
}

export function SettingsTab({
  data,
  updateData,
  authMode,
  isAuthenticated,
  signOut,
  onReplayOnboarding,
  onReplayTutorial,
}: SettingsTabProps) {
  const [showDeleteHistory, setShowDeleteHistory] = useState(false);
  const [showFullReset, setShowFullReset] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleDeleteHistory = async () => {
    setIsUpdating(true);
    await updateData({
      workoutLogs: [],
      sportSessions: [],
      mobilityLogs: [],
      foodLog: [],
      energyCheckIns: [],
      calisthenicsProgress: {},
    });
    setShowDeleteHistory(false);
    setIsUpdating(false);
  };

  const handleFullReset = async () => {
    setIsUpdating(true);
    await updateData(DEFAULT_APP_DATA);
    setShowFullReset(false);
    setIsUpdating(false);
  };

  const handleSignOut = async () => {
    setIsUpdating(true);
    await signOut();
    setIsUpdating(false);
  };

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto space-y-6 animate-fade-in">
      <h1 className="font-serif italic text-2xl text-white">Settings</h1>

      {/* Account Section */}
      <section className="card p-5">
        <div className="section-header mb-4">
          <User className="section-icon" />
          <h2 className="section-title">Account</h2>
        </div>

        <div className="space-y-3">
          {isAuthenticated ? (
            <div className="flex items-center justify-between p-4 bg-ink-700/50 border border-ink-600">
              <div>
                <div className="text-sm text-white">Signed in</div>
                <div className="text-xs text-gray-500">Data syncing across devices</div>
              </div>
              <button
                onClick={handleSignOut}
                disabled={isUpdating}
                className="btn btn-ghost text-sm"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between p-4 bg-ink-700/50 border border-ink-600">
              <div>
                <div className="text-sm text-white">Local mode</div>
                <div className="text-xs text-gray-500">Data stored on this device only</div>
              </div>
              <button
                onClick={() => {}}
                className="btn btn-ghost text-sm"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Sign In
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Training Focus */}
      <section className="card p-5">
        <div className="section-header mb-4">
          <Target className="section-icon" />
          <h2 className="section-title">Training Focus</h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {data.onboarding?.focusAreas.map((area) => (
            <span
              key={area}
              className="px-3 py-1.5 text-xs font-mono bg-brass-500/10 border border-brass-500/30 text-brass-400"
            >
              {area.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
            </span>
          ))}
        </div>

        <div className="space-y-2">
          <button
            onClick={onReplayOnboarding}
            className="w-full btn btn-ghost justify-between"
          >
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4" />
              <span className="text-sm">Edit Focus Areas</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-500" />
          </button>

          <button
            onClick={onReplayTutorial}
            className="w-full btn btn-ghost justify-between"
          >
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="text-sm">Replay Guide</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </section>

      {/* Nutrition Goals */}
      <section className="card p-5">
        <div className="section-header mb-4">
          <Settings className="section-icon" />
          <h2 className="section-title">Nutrition Goals</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
              Daily Calories
            </label>
            <input
              type="number"
              value={data.nutritionGoals.calorieTarget}
              onChange={async (e) => {
                await updateData({
                  nutritionGoals: {
                    ...data.nutritionGoals,
                    calorieTarget: parseInt(e.target.value) || 2000,
                  },
                });
              }}
              className="input"
              min="500"
              max="10000"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
              Protein (g)
            </label>
            <input
              type="number"
              value={data.nutritionGoals.proteinTarget}
              onChange={async (e) => {
                await updateData({
                  nutritionGoals: {
                    ...data.nutritionGoals,
                    proteinTarget: parseInt(e.target.value) || 150,
                  },
                });
              }}
              className="input"
              min="0"
              max="500"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
              Carbs (g)
            </label>
            <input
              type="number"
              value={data.nutritionGoals.carbTarget}
              onChange={async (e) => {
                await updateData({
                  nutritionGoals: {
                    ...data.nutritionGoals,
                    carbTarget: parseInt(e.target.value) || 250,
                  },
                });
              }}
              className="input"
              min="0"
              max="1000"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
              Fat (g)
            </label>
            <input
              type="number"
              value={data.nutritionGoals.fatTarget}
              onChange={async (e) => {
                await updateData({
                  nutritionGoals: {
                    ...data.nutritionGoals,
                    fatTarget: parseInt(e.target.value) || 65,
                  },
                });
              }}
              className="input"
              min="0"
              max="300"
            />
          </div>
        </div>
      </section>

      {/* Data Management */}
      <section className="card p-5">
        <div className="section-header mb-4">
          <Trash2 className="w-5 h-5 text-rust-400" />
          <h2 className="section-title">Data Management</h2>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => setShowDeleteHistory(true)}
            className="w-full btn btn-ghost border-rust-500/30 text-rust-400 justify-between"
          >
            <div className="flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              <span className="text-sm">Clear Session History</span>
            </div>
            <ChevronRight className="w-4 h-4" />
          </button>
          <p className="text-xs text-gray-500 pl-6">
            Removes all logs while keeping your progress levels
          </p>

          <div className="border-t border-ink-600 pt-3 mt-3">
            <button
              onClick={() => setShowFullReset(true)}
              className="w-full btn btn-danger justify-between"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm">Full Reset</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-gray-500 pl-6 mt-1">
              Deletes everything and returns to onboarding
            </p>
          </div>
        </div>
      </section>

      {/* Delete History Modal */}
      {showDeleteHistory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="card w-full max-w-sm p-6 animate-fade-in">
            <div className="section-header mb-4">
              <AlertTriangle className="w-5 h-5 text-rust-400" />
              <h3 className="section-title">Clear History</h3>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              This will delete all your session logs (workouts, sport sessions, mobility, food, energy check-ins) but keep your progress levels.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteHistory(false)}
                className="btn btn-ghost flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteHistory}
                disabled={isUpdating}
                className="btn btn-danger flex-1"
              >
                {isUpdating ? 'Clearing...' : 'Clear'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Reset Modal */}
      {showFullReset && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="card w-full max-w-sm p-6 animate-fade-in">
            <div className="section-header mb-4">
              <AlertTriangle className="w-5 h-5 text-rust-400" />
              <h3 className="section-title">Full Reset</h3>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              This will permanently delete all your data including progress, history, and settings. You'll need to complete onboarding again.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowFullReset(false)}
                className="btn btn-ghost flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleFullReset}
                disabled={isUpdating}
                className="btn btn-danger flex-1"
              >
                {isUpdating ? 'Resetting...' : 'Reset Everything'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* App Info */}
      <div className="text-center text-xs text-gray-600 py-4">
        <p>Apex v1.0.0</p>
        <p className="mt-1">All-in-One Training Tracker</p>
      </div>
    </div>
  );
}
