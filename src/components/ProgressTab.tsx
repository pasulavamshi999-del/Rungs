import { useMemo } from 'react';
import {
  AppData,
  CALISTHENICS_SKILLS,
  WORKOUT_PROGRAMS,
  BOXING_TECHNIQUES,
  WRESTLING_TECHNIQUES,
  MARTIAL_ARTS_TECHNIQUES,
} from '../types';
import {
  Activity,
  Dumbbell,
  Swords,
  Apple,
  AlertTriangle,
  Check,
} from 'lucide-react';

interface ProgressTabProps {
  data: AppData;
  updateData: (updates: Partial<AppData>) => Promise<void>;
}

export function ProgressTab({ data, updateData }: ProgressTabProps) {
  const focusAreas = data.onboarding?.focusAreas || [];

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto space-y-6 animate-fade-in">
      <h1 className="font-serif italic text-2xl text-white">Progress</h1>

      {focusAreas.includes('calisthenics') && (
        <CalisthenicsProgressSection data={data} />
      )}

      {(focusAreas.includes('bodybuilding') ||
        focusAreas.includes('general_fitness') ||
        focusAreas.includes('fat_loss') ||
        focusAreas.includes('gym_strength')) && (
        <WorkoutProgressSection data={data} />
      )}

      {(focusAreas.includes('boxing') ||
        focusAreas.includes('wrestling') ||
        focusAreas.includes('martial_arts')) && (
        <SportProgressSection data={data} />
      )}

      <NutritionProgressSection data={data} />

      {focusAreas.includes('calisthenics') && (
        <PlateauSection data={data} />
      )}
    </div>
  );
}

function CalisthenicsProgressSection({ data }: { data: AppData }) {
  const skills = CALISTHENICS_SKILLS.map((skill) => {
    const progress = data.calisthenicsProgress[skill.name];
    return {
      ...skill,
      progress,
      currentStep: progress?.currentStep || 0,
      sessions: progress?.sessions.length || 0,
      bestHoldTime: progress?.bestHoldTime,
      bestReps: progress?.bestReps,
    };
  });

  return (
    <section className="space-y-4">
      <div className="section-header">
        <Activity className="section-icon" />
        <h2 className="section-title">Calisthenics Skills</h2>
      </div>

      <div className="space-y-3">
        {skills.map((skill) => {
          const progressPct = ((skill.currentStep + 1) / skill.steps.length) * 100;
          const isComplete = skill.currentStep >= skill.steps.length - 1 && skill.sessions > 0;

          return (
            <div key={skill.name} className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-white">{skill.name}</span>
                  {isComplete && (
                    <span className="px-2 py-0.5 text-xs font-mono bg-success-500/20 text-success-400 border border-success-500/30">
                      Mastered
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-500">
                  {skill.currentStep + 1}/{skill.steps.length}
                </span>
              </div>

              <div className="flex gap-1 mb-3">
                {skill.steps.map((_, i) => (
                  <div
                    key={i}
                    className={`rung flex-1 ${
                      i < skill.currentStep
                        ? 'rung-filled'
                        : i === skill.currentStep && skill.sessions > 0
                        ? 'rung-filled'
                        : 'rung-empty'
                    }`}
                  />
                ))}
              </div>

              <div className="text-xs text-gray-500">
                {skill.sessions} sessions logged
                {skill.bestHoldTime && ` | Best hold: ${skill.bestHoldTime}s`}
                {skill.bestReps && ` | Best reps: ${skill.bestReps}`}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function WorkoutProgressSection({ data }: { data: AppData }) {
  const recentWorkouts = useMemo(() => {
    const sorted = [...data.workoutLogs].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    return sorted.slice(0, 10);
  }, [data.workoutLogs]);

  const weeklyVolume = useMemo(() => {
    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);
    const weekAgo = thisWeek.toISOString().split('T')[0];

    return data.workoutLogs
      .filter((l) => l.date >= weekAgo)
      .reduce((sum, log) => {
        const totalVolume = log.exercises.reduce((eSum, ex) => {
          return (
            eSum +
            ex.sets.reduce((sSum, set) => {
              return sSum + (set.weight || 0) * set.reps * (set.completed ? 1 : 0);
            }, 0)
          );
        }, 0);
        return sum + totalVolume;
      }, 0);
  }, [data.workoutLogs]);

  const exercisePRs = useMemo(() => {
    const prs: Record<string, { weight: number; date: string }> = {};
    const sorted = [...data.workoutLogs].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    sorted.forEach((log) => {
      log.exercises.forEach((ex) => {
        ex.sets.forEach((set) => {
          if (set.weight && set.completed) {
            if (!prs[ex.name] || set.weight > prs[ex.name].weight) {
              prs[ex.name] = { weight: set.weight, date: log.date };
            }
          }
        });
      });
    });

    return prs;
  }, [data.workoutLogs]);

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <Dumbbell className="section-icon" />
        <h2 className="section-title">Training History</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4 text-center">
          <div className="stat-value">{data.workoutLogs.length}</div>
          <div className="stat-label mt-1">Total Workouts</div>
        </div>
        <div className="card p-4 text-center">
          <div className="stat-value">{(weeklyVolume / 1000).toFixed(1)}k</div>
          <div className="stat-label mt-1">Weekly Volume (lb)</div>
        </div>
      </div>

      {Object.keys(exercisePRs).length > 0 && (
        <div className="card p-4">
          <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3">Personal Records</h3>
          <div className="space-y-2">
            {Object.entries(exercisePRs)
              .slice(0, 5)
              .map(([exercise, pr]) => (
                <div
                  key={exercise}
                  className="flex items-center justify-between py-2 border-b border-ink-600 last:border-0"
                >
                  <span className="font-mono text-sm text-white">{exercise}</span>
                  <span className="font-mono text-sm text-brass-400">{pr.weight} lb</span>
                </div>
              ))}
          </div>
        </div>
      )}

      {recentWorkouts.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs uppercase tracking-wider text-gray-500">Recent Sessions</h3>
          {recentWorkouts.map((log, i) => {
            const program = WORKOUT_PROGRAMS.find((p) => p.id === log.programId);
            const completedSets = log.exercises.reduce(
              (sum, ex) => sum + ex.sets.filter((s) => s.completed).length,
              0
            );
            const totalSets = log.exercises.reduce((sum, ex) => sum + ex.sets.length, 0);

            return (
              <div key={i} className="card p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-sm text-white">{program?.name || 'Workout'}</div>
                    <div className="text-xs text-gray-500">{log.dayName}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">{log.date}</div>
                    <div className="text-xs text-gray-500">
                      {completedSets}/{totalSets} sets
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function SportProgressSection({ data }: { data: AppData }) {
  const focusAreas = data.onboarding?.focusAreas || [];

  const weeklyStatsBySport = useMemo(() => {
    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);
    const weekAgo = thisWeek.toISOString().split('T')[0];

    const stats: Record<string, { sessions: number; minutes: number }> = {
      boxing: { sessions: 0, minutes: 0 },
      wrestling: { sessions: 0, minutes: 0 },
      martial_arts: { sessions: 0, minutes: 0 },
    };

    data.sportSessions
      .filter((s) => s.date >= weekAgo)
      .forEach((s) => {
        stats[s.sport].sessions++;
        stats[s.sport].minutes += s.durationMinutes;
      });

    return stats;
  }, [data.sportSessions]);

  const recentSessions = useMemo(() => {
    return [...data.sportSessions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 10);
  }, [data.sportSessions]);

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <Swords className="section-icon" />
        <h2 className="section-title">Sport Training</h2>
      </div>

      {/* Weekly Volume Summary Per Sport */}
      <div className="space-y-3">
        {focusAreas.includes('boxing') && (
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-mono text-sm text-white">Boxing</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="stat-value text-lg">{weeklyStatsBySport.boxing.sessions}</div>
                <div className="stat-label">Sessions This Week</div>
              </div>
              <div className="text-center">
                <div className="stat-value text-lg">{weeklyStatsBySport.boxing.minutes}</div>
                <div className="stat-label">Minutes This Week</div>
              </div>
            </div>
          </div>
        )}

        {focusAreas.includes('wrestling') && (
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-mono text-sm text-white">Wrestling</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="stat-value text-lg">{weeklyStatsBySport.wrestling.sessions}</div>
                <div className="stat-label">Sessions This Week</div>
              </div>
              <div className="text-center">
                <div className="stat-value text-lg">{weeklyStatsBySport.wrestling.minutes}</div>
                <div className="stat-label">Minutes This Week</div>
              </div>
            </div>
          </div>
        )}

        {focusAreas.includes('martial_arts') && (
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-mono text-sm text-white">Martial Arts</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="stat-value text-lg">{weeklyStatsBySport.martial_arts.sessions}</div>
                <div className="stat-label">Sessions This Week</div>
              </div>
              <div className="text-center">
                <div className="stat-value text-lg">{weeklyStatsBySport.martial_arts.minutes}</div>
                <div className="stat-label">Minutes This Week</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Technique Checklists */}
      {focusAreas.includes('boxing') && (
        <TechniqueChecklistSection
          sport="boxing"
          techniques={BOXING_TECHNIQUES}
          data={data}
          updateData={updateData}
        />
      )}
      {focusAreas.includes('wrestling') && (
        <TechniqueChecklistSection
          sport="wrestling"
          techniques={WRESTLING_TECHNIQUES}
          data={data}
          updateData={updateData}
        />
      )}
      {focusAreas.includes('martial_arts') && (
        <TechniqueChecklistSection
          sport="martial_arts"
          techniques={MARTIAL_ARTS_TECHNIQUES}
          data={data}
          updateData={updateData}
        />
      )}

      {/* Recent Sessions */}
      {recentSessions.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs uppercase tracking-wider text-gray-500">Recent Sessions</h3>
          {recentSessions.map((session) => (
            <div key={session.id} className="card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-sm text-white">
                    {session.sport === 'martial_arts' ? 'Martial Arts' : session.sport.charAt(0).toUpperCase() + session.sport.slice(1)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {session.type.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">{session.date}</div>
                  <div className="text-xs text-gray-500">
                    {session.durationMinutes}min | Int: {session.intensity}/5
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function TechniqueChecklistSection({
  sport,
  techniques,
  data,
  updateData,
}: {
  sport: 'boxing' | 'wrestling' | 'martial_arts';
  techniques: { name: string }[];
  data: AppData;
  updateData: (updates: Partial<AppData>) => Promise<void>;
}) {
  const today = new Date().toISOString().split('T')[0];
  const checklist = data.techniqueChecklists.find((c) => c.sport === sport);
  const sportLabel = sport === 'martial_arts' ? 'Martial Arts' : sport.charAt(0).toUpperCase() + sport.slice(1);

  const toggleTechniquePracticed = async (techName: string) => {
    const existingChecklists = data.techniqueChecklists.filter((c) => c.sport !== sport);
    const currentTechniques = checklist?.techniques || techniques.map((t) => ({ name: t.name }));

    const existingTech = currentTechniques.find((t) => t.name === techName);
    const isCurrentlyPracticedToday = existingTech?.lastPracticed === today;

    const updatedTechniques = techniques.map((t) => {
      const existing = currentTechniques.find((ct) => ct.name === t.name);
      return {
        name: t.name,
        lastPracticed: t.name === techName
          ? (isCurrentlyPracticedToday ? undefined : today)
          : existing?.lastPracticed,
      };
    });

    await updateData({
      techniqueChecklists: [
        ...existingChecklists,
        { sport, techniques: updatedTechniques },
      ],
    });
  };

  // Count how many times each technique has been practiced
  const techniqueStats = techniques.map((t) => {
    const lastPracticed = checklist?.techniques.find((ct) => ct.name === t.name)?.lastPracticed;
    const practicedToday = lastPracticed === today;

    // Count practice frequency (based on sessions that included this technique)
    const practiceCount = data.sportSessions
      .filter((s) => s.sport === sport)
      .reduce((count, s) => {
        // Simple heuristic: if session was technique type, assume all techniques practiced
        if (s.type === 'technique') return count + 1;
        return count;
      }, 0);

    return {
      name: t.name,
      lastPracticed,
      practicedToday,
      practiceCount,
    };
  });

  return (
    <div className="card p-4">
      <h3 className="font-serif italic text-lg text-white mb-3">{sportLabel} Techniques</h3>
      <p className="text-xs text-gray-500 mb-3">Tap to mark as practiced today</p>
      <div className="space-y-2">
        {techniqueStats.map((tech) => (
          <button
            key={tech.name}
            onClick={() => toggleTechniquePracticed(tech.name)}
            className={`w-full flex items-center justify-between p-3 border transition-all ${
              tech.practicedToday
                ? 'bg-success-500/10 border-success-500'
                : 'bg-ink-700/50 border-ink-600 hover:bg-ink-700'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 border flex items-center justify-center ${
                tech.practicedToday ? 'bg-success-500 border-success-500' : 'border-ink-500'
              }`}>
                {tech.practicedToday && <Check className="w-3 h-3 text-white" />}
              </div>
              <span className={`text-sm ${tech.practicedToday ? 'text-success-400' : 'text-gray-300'}`}>
                {tech.name}
              </span>
            </div>
            {tech.lastPracticed && !tech.practicedToday && (
              <span className="text-xs text-gray-500">Last: {tech.lastPracticed}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function NutritionProgressSection({ data }: { data: AppData }) {
  const today = new Date().toISOString().split('T')[0];
  const todaysFood = data.foodLog.filter((f) => f.date === today);

  const totals = useMemo(() => {
    return {
      calories: todaysFood.reduce((sum, f) => sum + f.calories, 0),
      protein: todaysFood.reduce((sum, f) => sum + f.protein, 0),
      carbs: todaysFood.reduce((sum, f) => sum + f.carbs, 0),
      fat: todaysFood.reduce((sum, f) => sum + f.fat, 0),
    };
  }, [todaysFood]);

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <Apple className="section-icon" />
        <h2 className="section-title">Nutrition Today</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-wider text-gray-500">Calories</span>
            <span className="font-mono text-sm text-brass-400">
              {totals.calories}/{data.nutritionGoals.calorieTarget}
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${Math.min((totals.calories / data.nutritionGoals.calorieTarget) * 100, 100)}%`,
              }}
            />
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-wider text-gray-500">Protein</span>
            <span className="font-mono text-sm text-brass-400">
              {totals.protein}g/{data.nutritionGoals.proteinTarget}g
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${Math.min((totals.protein / data.nutritionGoals.proteinTarget) * 100, 100)}%`,
              }}
            />
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-wider text-gray-500">Carbs</span>
            <span className="font-mono text-sm text-gray-400">
              {totals.carbs}g/{data.nutritionGoals.carbTarget}g
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${Math.min((totals.carbs / data.nutritionGoals.carbTarget) * 100, 100)}%`,
              }}
            />
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-wider text-gray-500">Fat</span>
            <span className="font-mono text-sm text-gray-400">
              {totals.fat}g/{data.nutritionGoals.fatTarget}g
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${Math.min((totals.fat / data.nutritionGoals.fatTarget) * 100, 100)}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PlateauSection({ data }: { data: AppData }) {
  const plateaus = useMemo(() => {
    const detected: { skill: string; message: string }[] = [];

    Object.entries(data.calisthenicsProgress).forEach(([skillName, progress]) => {
      if (progress.sessions.length < 6) return;

      const recent6 = progress.sessions.slice(-6);
      const first3 = recent6.slice(0, 3);
      const last3 = recent6.slice(3);

      const first3Avg = first3.reduce(
        (sum, s) => sum + (s.holdTime || s.reps || 0),
        0
      ) / 3;
      const last3Avg = last3.reduce(
        (sum, s) => sum + (s.holdTime || s.reps || 0),
        0
      ) / 3;

      const plateau = last3Avg <= first3Avg * 1.05 && last3Avg >= first3Avg * 0.95;
      const regression = last3Avg < first3Avg * 0.95;

      if (plateau) {
        detected.push({
          skill: skillName,
          message: `No improvement in last 3 sessions. Consider trying a variation or deload.`,
        });
      } else if (regression) {
        detected.push({
          skill: skillName,
          message: `Performance declining. Focus on recovery or reduce intensity.`,
        });
      }
    });

    return detected;
  }, [data.calisthenicsProgress]);

  if (plateaus.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-rust-400" />
        <h2 className="section-title">Plateau Alerts</h2>
      </div>

      <div className="space-y-3">
        {plateaus.map((p, i) => (
          <div key={i} className="card p-4 border-rust-500/30">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rust-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-sm text-white">{p.skill}</div>
                <div className="text-xs text-gray-400 mt-1">{p.message}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
