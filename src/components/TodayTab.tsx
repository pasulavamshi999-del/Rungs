import { useState, useMemo } from 'react';
import { AppData, EnergyLevel, CALISTHENICS_SKILLS, WORKOUT_PROGRAMS } from '../types';
import { LogType, SportType } from '../App';
import { Battery, Target, Activity, Dumbbell, Swords, ChevronRight, Sun, Moon, Zap, Apple, StretchVertical } from 'lucide-react';

interface TodayTabProps {
  data: AppData;
  updateData: (updates: Partial<AppData>) => Promise<void>;
  onNavigateToLog: (logType: LogType, sport?: SportType) => void;
}

export function TodayTab({ data, updateData, onNavigateToLog }: TodayTabProps) {
  const today = new Date().toISOString().split('T')[0];
  const todayCheckIn = data.energyCheckIns.find((c) => c.date === today);
  const [selectedEnergy, setSelectedEnergy] = useState<EnergyLevel | null>(
    todayCheckIn?.energyLevel || null
  );
  const [isSaving, setIsSaving] = useState(false);

  const recommendations = useMemo(() => {
    if (!selectedEnergy) return [];
    const recs: { title: string; description: string; type: string }[] = [];

    const areas = data.onboarding?.focusAreas || [];

    if (areas.includes('calisthenics')) {
      if (selectedEnergy === 'high') {
        recs.push({
          title: 'Push Skill Practice',
          description: 'Hit your hardest progression step',
          type: 'calisthenics',
        });
      } else if (selectedEnergy === 'low') {
        recs.push({
          title: 'Technique Work',
          description: 'Focus on form and easy progressions',
          type: 'calisthenics',
        });
      } else {
        recs.push({
          title: 'Skill Session',
          description: 'Work your current progression level',
          type: 'calisthenics',
        });
      }
    }

    if (areas.includes('bodybuilding') || areas.includes('gym_strength')) {
      if (selectedEnergy === 'high') {
        recs.push({
          title: 'Heavy Compound Day',
          description: 'PR attempt on main lifts',
          type: 'strength',
        });
      } else if (selectedEnergy === 'low') {
        recs.push({
          title: 'Accessory Work',
          description: 'Light isolation exercises',
          type: 'strength',
        });
      } else {
        recs.push({
          title: 'Standard Training',
          description: 'Follow your program',
          type: 'strength',
        });
      }
    }

    if (areas.includes('boxing') || areas.includes('wrestling') || areas.includes('martial_arts')) {
      if (selectedEnergy === 'high') {
        recs.push({
          title: 'Sparring/Competition Prep',
          description: 'High-intensity training session',
          type: 'sport',
        });
      } else {
        recs.push({
          title: 'Technique Drills',
          description: 'Focus on fundamentals and timing',
          type: 'sport',
        });
      }
    }

    if (selectedEnergy === 'low') {
      recs.push({
        title: 'Mobility & Recovery',
        description: 'Light stretching and movement',
        type: 'recovery',
      });
    }

    return recs;
  }, [selectedEnergy, data.onboarding]);

  const handleEnergySelect = async (level: EnergyLevel) => {
    setSelectedEnergy(level);
    setIsSaving(true);

    const existingCheckIns = data.energyCheckIns.filter((c) => c.date !== today);
    const newCheckIns = [
      ...existingCheckIns,
      { date: today, energyLevel: level },
    ];

    await updateData({ energyCheckIns: newCheckIns });
    setIsSaving(false);
  };

  const getRecommendedLogType = (type: string): LogType => {
    switch (type) {
      case 'calisthenics': return 'calisthenics';
      case 'strength': return 'workout';
      case 'sport': return 'sport';
      case 'recovery': return 'mobility';
      default: return null;
    }
  };

  const getStats = () => {
    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);
    const weekAgo = thisWeek.toISOString().split('T')[0];

    return {
      workoutsThisWeek: data.workoutLogs.filter((l) => l.date >= weekAgo).length,
      sportSessionsThisWeek: data.sportSessions.filter((s) => s.date >= weekAgo).length,
      mealsLoggedToday: data.foodLog.filter((f) => f.date === today).length,
    };
  };

  const stats = getStats();

  // Determine program based on focus areas and split style
  const getProgram = () => {
    const areas = data.onboarding?.focusAreas || [];
    const split = data.onboarding?.splitStyle;

    if (areas.includes('gym_strength') || areas.includes('bodybuilding')) {
      return WORKOUT_PROGRAMS.find(p => p.id === (split || 'ppl_6day'));
    }
    if (areas.includes('general_fitness')) {
      return WORKOUT_PROGRAMS.find(p => p.id === (split || 'full_body_strength'));
    }
    if (areas.includes('fat_loss')) {
      return WORKOUT_PROGRAMS.find(p => p.id === (split || 'fat_loss_circuit'));
    }
    return null;
  };
  const splitProgram = getProgram();

  return (
    <div className="px-4 py-6 space-y-6 max-w-2xl mx-auto">
      {/* Energy Check-in */}
      <section className="card p-5">
        <div className="flex items-center gap-3 mb-4">
          <Battery className="w-5 h-5 text-brass-400" />
          <h2 className="font-serif italic text-xl text-white">Daily Check-in</h2>
        </div>
        <p className="text-gray-400 text-sm mb-4">
          How's your energy today?
        </p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { level: 'low' as EnergyLevel, icon: Moon, label: 'Low', color: 'clay' },
            { level: 'normal' as EnergyLevel, icon: Sun, label: 'Normal', color: 'brass' },
            { level: 'high' as EnergyLevel, icon: Zap, label: 'High', color: 'success' },
          ].map(({ level, icon: Icon, label, color }) => (
            <button
              key={level}
              onClick={() => handleEnergySelect(level)}
              disabled={isSaving}
              className={`flex flex-col items-center gap-2 p-4 border transition-all ${
                selectedEnergy === level
                  ? `bg-${color}-500/10 border-${color}-500`
                  : 'bg-ink-700/50 border-ink-600 hover:border-ink-500'
              }`}
            >
              <Icon className={`w-6 h-6 ${
                selectedEnergy === level
                  ? `text-${color}-400`
                  : 'text-gray-400'
              }`} />
              <span className={`font-mono text-sm ${
                selectedEnergy === level ? 'text-white' : 'text-gray-300'
              }`}>
                {label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Today's Recommendation */}
      {selectedEnergy && recommendations.length > 0 && (
        <section className="card p-5">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-5 h-5 text-brass-400" />
            <h2 className="font-serif italic text-xl text-white">Today's Focus</h2>
          </div>
          <div className="space-y-3">
            {recommendations.map((rec, i) => (
              <button
                key={i}
                onClick={() => {
                  const logType = getRecommendedLogType(rec.type);
                  if (logType) onNavigateToLog(logType);
                }}
                className="flex items-center justify-between p-4 bg-ink-700/50 border border-ink-600 w-full hover:bg-ink-700 transition-colors"
              >
                <div className="text-left">
                  <div className="font-mono text-sm text-white">{rec.title}</div>
                  <div className="text-xs text-gray-500">{rec.description}</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Quick Stats */}
      <section className="grid grid-cols-3 gap-3">
        <div className="card p-4 text-center">
          <div className="stat-value">{stats.workoutsThisWeek}</div>
          <div className="stat-label mt-1">Workouts</div>
        </div>
        <div className="card p-4 text-center">
          <div className="stat-value">{stats.sportSessionsThisWeek}</div>
          <div className="stat-label mt-1">Sessions</div>
        </div>
        <div className="card p-4 text-center">
          <div className="stat-value">{stats.mealsLoggedToday}</div>
          <div className="stat-label mt-1">Meals</div>
        </div>
      </section>

      {/* Gym Split Overview */}
      {splitProgram && (
        <section className="card p-5">
          <div className="flex items-center gap-3 mb-4">
            <Dumbbell className="w-5 h-5 text-brass-400" />
            <h2 className="font-serif italic text-xl text-white">{splitProgram.name}</h2>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {splitProgram.days.map((day, i) => {
              const isRestDay = day.exercises.length === 0;
              const todayLog = data.workoutLogs.find(
                l => l.date === today && l.dayName === day.name
              );
              return (
                <button
                  key={i}
                  onClick={() => onNavigateToLog('workout')}
                  className={`p-3 border transition-all ${
                    isRestDay
                      ? 'bg-ink-800 border-ink-700'
                      : todayLog
                      ? 'bg-success-500/10 border-success-500'
                      : 'bg-ink-700/50 border-ink-600 hover:border-ink-500'
                  }`}
                >
                  <div className={`font-mono text-xs ${
                    isRestDay ? 'text-gray-500' : todayLog ? 'text-success-400' : 'text-white'
                  }`}>
                    {day.name}
                  </div>
                  {isRestDay && (
                    <div className="text-[10px] text-gray-600 mt-1">Rest</div>
                  )}
                  {todayLog && (
                    <div className="text-[10px] text-success-400 mt-1">Done</div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Quick Actions */}
      <section className="space-y-2">
        {data.onboarding?.focusAreas.includes('calisthenics') && (
          <button
            onClick={() => onNavigateToLog('calisthenics')}
            className="card w-full p-4 flex items-center justify-between hover:bg-ink-700/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-clay-400" />
              <span className="font-mono text-sm">Log Skill Session</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </button>
        )}
        {(data.onboarding?.focusAreas.includes('bodybuilding') ||
          data.onboarding?.focusAreas.includes('gym_strength') ||
          data.onboarding?.focusAreas.includes('general_fitness')) && (
          <button
            onClick={() => onNavigateToLog('workout')}
            className="card w-full p-4 flex items-center justify-between hover:bg-ink-700/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Dumbbell className="w-5 h-5 text-clay-400" />
              <span className="font-mono text-sm">Start Workout</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </button>
        )}
        {(data.onboarding?.focusAreas.includes('boxing') ||
          data.onboarding?.focusAreas.includes('wrestling') ||
          data.onboarding?.focusAreas.includes('martial_arts')) && (
          <>
            {data.onboarding?.focusAreas.includes('boxing') && (
              <button
                onClick={() => onNavigateToLog('sport', 'boxing')}
                className="card w-full p-4 flex items-center justify-between hover:bg-ink-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Swords className="w-5 h-5 text-clay-400" />
                  <span className="font-mono text-sm">Log Boxing Session</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500" />
              </button>
            )}
            {data.onboarding?.focusAreas.includes('wrestling') && (
              <button
                onClick={() => onNavigateToLog('sport', 'wrestling')}
                className="card w-full p-4 flex items-center justify-between hover:bg-ink-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Swords className="w-5 h-5 text-clay-400" />
                  <span className="font-mono text-sm">Log Wrestling Session</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500" />
              </button>
            )}
            {data.onboarding?.focusAreas.includes('martial_arts') && (
              <button
                onClick={() => onNavigateToLog('sport', 'martial_arts')}
                className="card w-full p-4 flex items-center justify-between hover:bg-ink-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Swords className="w-5 h-5 text-clay-400" />
                  <span className="font-mono text-sm">Log Martial Arts Session</span>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500" />
              </button>
            )}
          </>
        )}
        <button
          onClick={() => onNavigateToLog('nutrition')}
          className="card w-full p-4 flex items-center justify-between hover:bg-ink-700/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Apple className="w-5 h-5 text-clay-400" />
            <span className="font-mono text-sm">Log Meal</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>
        <button
          onClick={() => onNavigateToLog('mobility')}
          className="card w-full p-4 flex items-center justify-between hover:bg-ink-700/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <StretchVertical className="w-5 h-5 text-clay-400" />
            <span className="font-mono text-sm">Log Mobility Session</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>
      </section>
    </div>
  );
}
