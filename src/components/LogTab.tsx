import { useState, useEffect, useMemo } from 'react';
import {
  AppData,
  FocusArea,
  CalisthenicsSession,
  CalisthenicsProgress,
  WorkoutLog,
  SportSession,
  FoodEntry,
  MobilityLog,
  TechniqueItem,
  CALISTHENICS_SKILLS,
  WORKOUT_PROGRAMS,
  MOBILITY_ROUTINES,
  BOXING_TECHNIQUES,
  WRESTLING_TECHNIQUES,
  MARTIAL_ARTS_TECHNIQUES,
  ExerciseLogEntry,
  ExerciseSet,
} from '../types';
import { LogType, SportType } from '../App';
import {
  Activity,
  Dumbbell,
  Swords,
  Apple,
  StretchVertical,
  ChevronUp,
  Plus,
  X,
  Check,
  Save,
  Timer,
  TrendingUp,
  AlertCircle,
  Loader2,
} from 'lucide-react';

type LogTabProps = {
  data: AppData;
  updateData: (updates: Partial<AppData>) => Promise<void>;
  initialType?: LogType;
  initialSport?: SportType;
};

export function LogTab({ data, updateData, initialType, initialSport }: LogTabProps) {
  const [activeLog, setActiveLog] = useState<LogType>(initialType || null);
  const focusAreas = data.onboarding?.focusAreas || [];

  useEffect(() => {
    if (initialType && initialType !== activeLog) {
      setActiveLog(initialType);
    }
  }, [initialType]);

  const logOptions: { type: LogType; label: string; icon: typeof Activity; areas: FocusArea[] }[] = [
    { type: 'calisthenics', label: 'Calisthenics', icon: Activity, areas: ['calisthenics'] },
    { type: 'workout', label: 'Workout', icon: Dumbbell, areas: ['bodybuilding', 'general_fitness', 'fat_loss', 'gym_strength'] },
    { type: 'sport', label: 'Sport Session', icon: Swords, areas: ['boxing', 'wrestling', 'martial_arts'] },
    { type: 'nutrition', label: 'Nutrition', icon: Apple, areas: ['calisthenics', 'bodybuilding', 'general_fitness', 'fat_loss', 'boxing', 'wrestling', 'martial_arts', 'gym_strength'] },
    { type: 'mobility', label: 'Mobility', icon: StretchVertical, areas: ['calisthenics', 'bodybuilding', 'general_fitness', 'fat_loss', 'boxing', 'wrestling', 'martial_arts', 'gym_strength'] },
  ];

  const availableLogs = logOptions.filter((opt) =>
    opt.areas.some((a) => focusAreas.includes(a))
  );

  if (!activeLog) {
    return (
      <div className="px-4 py-6 max-w-2xl mx-auto animate-fade-in">
        <h1 className="font-serif italic text-2xl text-white mb-6">Log Training</h1>
        <div className="space-y-3">
          {availableLogs.map((opt, i) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.type}
                onClick={() => setActiveLog(opt.type)}
                className="card-interactive w-full p-4 flex items-center gap-4"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="w-10 h-10 bg-ink-700 border border-ink-600 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-clay-400" />
                </div>
                <span className="font-mono text-white">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto animate-fade-in">
      <button
        onClick={() => setActiveLog(null)}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors duration-150"
      >
        <ChevronUp className="w-4 h-4" />
        <span className="text-sm">Back</span>
      </button>

      {activeLog === 'calisthenics' && (
        <CalisthenicsLogger data={data} updateData={updateData} />
      )}
      {activeLog === 'workout' && (
        <WorkoutLogger data={data} updateData={updateData} />
      )}
      {activeLog === 'sport' && (
        <SportLogger data={data} updateData={updateData} initialSport={initialSport} />
      )}
      {activeLog === 'nutrition' && (
        <NutritionLogger data={data} updateData={updateData} />
      )}
      {activeLog === 'mobility' && (
        <MobilityLogger data={data} updateData={updateData} />
      )}
    </div>
  );
}

function CalisthenicsLogger({ data, updateData }: { data: AppData; updateData: LogTabProps['updateData'] }) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [holdTime, setHoldTime] = useState<string>('');
  const [reps, setReps] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const handleLog = async () => {
    if (!selectedSkill) return;
    setSaving(true);
    setSuccess(false);

    const session: CalisthenicsSession = {
      date: today,
      step,
      holdTime: holdTime ? parseInt(holdTime) : null,
      reps: reps ? parseInt(reps) : null,
      notes: notes || undefined,
    };

    const existingProgress = data.calisthenicsProgress[selectedSkill] || {
      skillName: selectedSkill,
      currentStep: 0,
      bestHoldTime: null,
      bestReps: null,
      sessions: [],
    };

    // Update current step if this is a new level achieved
    let newCurrentStep = existingProgress.currentStep;
    if (step > existingProgress.currentStep) {
      newCurrentStep = step;
    }

    const updatedProgress: CalisthenicsProgress = {
      ...existingProgress,
      currentStep: newCurrentStep,
      sessions: [...existingProgress.sessions, session],
      bestHoldTime:
        session.holdTime && (!existingProgress.bestHoldTime || session.holdTime > existingProgress.bestHoldTime)
          ? session.holdTime
          : existingProgress.bestHoldTime,
      bestReps:
        session.reps && (!existingProgress.bestReps || session.reps > existingProgress.bestReps)
          ? session.reps
          : existingProgress.bestReps,
    };

    await updateData({
      calisthenicsProgress: {
        ...data.calisthenicsProgress,
        [selectedSkill]: updatedProgress,
      },
    });

    setSaving(false);
    setSuccess(true);
    setHoldTime('');
    setReps('');
    setNotes('');

    setTimeout(() => {
      setSuccess(false);
      setSelectedSkill(null);
    }, 1500);
  };

  const skillProgress = selectedSkill ? data.calisthenicsProgress[selectedSkill] : null;

  return (
    <div className="space-y-6">
      <div className="section-header">
        <Activity className="section-icon" />
        <h2 className="section-title">Skill Session</h2>
      </div>

      {!selectedSkill ? (
        <div className="grid grid-cols-2 gap-3">
          {CALISTHENICS_SKILLS.map((skill, i) => {
            const progress = data.calisthenicsProgress[skill.name];
            return (
              <button
                key={skill.name}
                onClick={() => {
                  setSelectedSkill(skill.name);
                  setStep(progress?.currentStep || 0);
                }}
                className="card-interactive p-4 text-left"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="font-mono text-sm text-white">{skill.name}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {progress ? `Step ${progress.currentStep + 1}/${skill.steps.length}` : 'Not started'}
                </div>
                {progress && (
                  <div className="mt-3 flex gap-1">
                    {skill.steps.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 ${i <= progress.currentStep ? 'bg-brass-500' : 'bg-ink-600'}`}
                      />
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif italic text-lg text-white">{selectedSkill}</h3>
              <button onClick={() => setSelectedSkill(null)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2">
              {CALISTHENICS_SKILLS.find((s) => s.name === selectedSkill)?.steps.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setStep(i)}
                  className={`w-full p-3 text-left text-sm border transition-all ${
                    step === i
                      ? 'bg-brass-500/10 border-brass-500 text-white'
                      : i <= (skillProgress?.currentStep || 0)
                      ? 'bg-ink-700 border-ink-600 text-gray-300'
                      : 'bg-ink-800 border-ink-700 text-gray-500'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {i <= (skillProgress?.currentStep || 0) && i !== step && (
                      <Check className="w-4 h-4 text-success-400" />
                    )}
                    <span>{s}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="card p-4 space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                Hold Time (seconds)
              </label>
              <input
                type="number"
                value={holdTime}
                onChange={(e) => setHoldTime(e.target.value)}
                className="input"
                placeholder="e.g. 15"
                min="0"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                Reps
              </label>
              <input
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                className="input"
                placeholder="e.g. 8"
                min="0"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
                Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input min-h-[80px]"
                placeholder="How did it feel?"
              />
            </div>

            <button
              onClick={handleLog}
              disabled={saving || (!holdTime && !reps)}
              className="btn btn-primary w-full"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : success ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Saved!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Log Session
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function WorkoutLogger({ data, updateData }: { data: AppData; updateData: LogTabProps['updateData'] }) {
  const [selectedProgram, setSelectedProgram] = useState<string | null>(() => {
    // Auto-select the user's split choice if gym_strength selected
    if (data.onboarding?.focusAreas.includes('gym_strength')) {
      return data.onboarding.splitStyle || 'ppl_6day';
    }
    return null;
  });
  const [selectedDay, setSelectedDay] = useState(0);
  const [exercises, setExercises] = useState<ExerciseLogEntry[]>([]);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [activeExercise, setActiveExercise] = useState<number | null>(null);

  const today = new Date().toISOString().split('T')[0];
  const program = WORKOUT_PROGRAMS.find((p) => p.id === selectedProgram);

  // Get previous weights for each exercise
  const previousData = useMemo(() => {
    const prevWeights: Record<string, { weight: number | null; reps: number }> = {};
    const sortedLogs = [...data.workoutLogs].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    for (const log of sortedLogs) {
      for (const ex of log.exercises) {
        if (!prevWeights[ex.name] && ex.sets.length > 0) {
          const completedSet = ex.sets.find(s => s.completed && s.weight);
          if (completedSet) {
            prevWeights[ex.name] = { weight: completedSet.weight, reps: completedSet.reps };
          }
        }
      }
    }
    return prevWeights;
  }, [data.workoutLogs]);

  const startWorkout = () => {
    if (!program) return;
    const day = program.days[selectedDay];
    setExercises(
      day.exercises.map((e) => ({
        name: e.name,
        sets: Array(e.sets)
          .fill(null)
          .map(() => ({
            reps: parseInt(e.reps.split('-')[0]) || 10,
            weight: null,
            completed: false,
          })),
      }))
    );
    setActiveExercise(0);
  };

  const handleLog = async () => {
    if (!selectedProgram || !program) return;
    setSaving(true);
    setSuccess(false);

    const log: WorkoutLog = {
      date: today,
      programId: selectedProgram,
      dayName: program.days[selectedDay].name,
      exercises,
    };

    await updateData({
      workoutLogs: [...data.workoutLogs, log],
    });

    setSaving(false);
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      setExercises([]);
      setSelectedDay(0);
    }, 1500);
  };

  const updateSet = (exerciseIndex: number, setIndex: number, updates: Partial<ExerciseSet>) => {
    setExercises((prev) => {
      const updated = [...prev];
      updated[exerciseIndex] = {
        ...updated[exerciseIndex],
        sets: updated[exerciseIndex].sets.map((s, i) =>
          i === setIndex ? { ...s, ...updates } : s
        ),
      };
      return updated;
    });
  };

  const toggleSetComplete = (exerciseIndex: number, setIndex: number) => {
    setExercises((prev) => {
      const updated = [...prev];
      const set = updated[exerciseIndex].sets[setIndex];
      updated[exerciseIndex] = {
        ...updated[exerciseIndex],
        sets: updated[exerciseIndex].sets.map((s, i) =>
          i === setIndex ? { ...s, completed: !s.completed } : s
        ),
      };
      return updated;
    });
  };

  const completeExercise = (exerciseIndex: number) => {
    setExercises((prev) => {
      const updated = [...prev];
      updated[exerciseIndex] = {
        ...updated[exerciseIndex],
        sets: updated[exerciseIndex].sets.map((s) => ({
          ...s,
          completed: true,
        })),
      };
      return updated;
    });
    setActiveExercise(null);
  };

  if (!selectedProgram) {
    return (
      <div className="space-y-6">
        <div className="section-header">
          <Dumbbell className="section-icon" />
          <h2 className="section-title">Select Program</h2>
        </div>
        <div className="space-y-3">
          {WORKOUT_PROGRAMS.map((prog, i) => (
            <button
              key={prog.id}
              onClick={() => setSelectedProgram(prog.id)}
              className="card-interactive w-full p-4 text-left"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="font-mono text-sm text-white">{prog.name}</div>
              <div className="text-xs text-gray-500 mt-1">{prog.description}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (exercises.length === 0) {
    return (
      <div className="space-y-6">
        <div className="section-header">
          <Dumbbell className="section-icon" />
          <h2 className="section-title">{program?.name}</h2>
        </div>
        <div className="space-y-3">
          {program?.days.map((day, i) => {
            const todayLog = data.workoutLogs.find(
              l => l.date === today && l.dayName === day.name
            );
            const isRestDay = day.exercises.length === 0;
            return (
              <button
                key={i}
                onClick={() => setSelectedDay(i)}
                disabled={isRestDay}
                className={`card w-full p-4 text-left transition-all duration-150 ${
                  isRestDay
                    ? 'opacity-50 cursor-not-allowed'
                    : todayLog
                    ? 'border-success-500 bg-success-500/10 active:scale-[0.99]'
                    : selectedDay === i
                    ? 'border-brass-500 bg-brass-500/10 active:scale-[0.99]'
                    : 'hover:bg-ink-700/50 active:scale-[0.99]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-mono text-sm text-white">{day.name}</div>
                  {isRestDay && (
                    <span className="text-xs text-gray-500">Rest</span>
                  )}
                  {todayLog && (
                    <span className="text-xs text-success-400">Done</span>
                  )}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {day.exercises.length} exercises
                </div>
              </button>
            );
          })}
        </div>
        <button
          onClick={startWorkout}
          disabled={program?.days[selectedDay].exercises.length === 0}
          className="btn btn-primary w-full"
        >
          <Dumbbell className="w-4 h-4 mr-2" />
          Start Workout
        </button>
      </div>
    );
  }

  const totalSets = exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
  const completedSets = exercises.reduce(
    (sum, ex) => sum + ex.sets.filter((s) => s.completed).length,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif italic text-2xl text-white">{program?.days[selectedDay].name}</h2>
          <div className="text-sm text-gray-400 mt-1">
            {completedSets}/{totalSets} sets completed
          </div>
        </div>
        <Timer className="w-5 h-5 text-brass-400" />
      </div>

      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${(completedSets / totalSets) * 100}%` }}
        />
      </div>

      <div className="space-y-4">
        {exercises.map((exercise, ei) => {
          const isExpanded = activeExercise === ei;
          const exerciseComplete = exercise.sets.every((s) => s.completed);
          const prev = previousData[exercise.name];

          return (
            <div key={ei} className="card">
              <button
                onClick={() => setActiveExercise(isExpanded ? null : ei)}
                className="w-full p-4 text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {exerciseComplete ? (
                      <div className="w-6 h-6 bg-success-500 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 border border-ink-500" />
                    )}
                    <span className={`font-mono text-sm ${exerciseComplete ? 'text-success-400' : 'text-white'}`}>
                      {exercise.name}
                    </span>
                  </div>
                  <ChevronUp className={`w-4 h-4 text-gray-500 transition-transform ${isExpanded ? '' : 'rotate-180'}`} />
                </div>
                {prev && !exerciseComplete && (
                  <div className="flex items-center gap-2 mt-2 ml-9">
                    <TrendingUp className="w-3 h-3 text-brass-400" />
                    <span className="text-xs text-gray-500">
                      Last: {prev.weight} lb x {prev.reps}
                    </span>
                  </div>
                )}
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 space-y-2">
                  {exercise.sets.map((set, si) => (
                    <div key={si} className="flex items-center gap-3">
                      <button
                        onClick={() => toggleSetComplete(ei, si)}
                        className={`w-8 h-8 flex items-center justify-center border ${
                          set.completed
                            ? 'bg-success-500 border-success-500'
                            : 'border-ink-500 hover:border-ink-400'
                        }`}
                      >
                        {set.completed && <Check className="w-4 h-4 text-white" />}
                      </button>
                      <div className="flex-1">
                        <div className="text-xs text-gray-500">Set {si + 1}</div>
                      </div>
                      <input
                        type="number"
                        placeholder="reps"
                        value={set.reps || ''}
                        onChange={(e) => updateSet(ei, si, { reps: parseInt(e.target.value) || 0 })}
                        className="input w-16 text-center py-1 text-sm"
                        min="0"
                      />
                      <input
                        type="number"
                        placeholder="lb"
                        value={set.weight || ''}
                        onChange={(e) => updateSet(ei, si, { weight: parseFloat(e.target.value) || null })}
                        className="input w-16 text-center py-1 text-sm"
                        min="0"
                      />
                    </div>
                  ))}

                  <button
                    onClick={() => completeExercise(ei)}
                    className="btn btn-ghost w-full text-sm"
                  >
                    Complete Exercise
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={handleLog}
        disabled={saving || completedSets === 0}
        className="btn btn-primary w-full"
      >
        {saving ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : success ? (
          <>
            <Check className="w-4 h-4 mr-2" />
            Workout Complete!
          </>
        ) : (
          <>
            <Save className="w-4 h-4 mr-2" />
            Complete Workout
          </>
        )}
      </button>
    </div>
  );
}

function SportLogger({ data, updateData, initialSport }: { data: AppData; updateData: LogTabProps['updateData']; initialSport?: SportType }) {
  const [sport, setSport] = useState<'boxing' | 'wrestling' | 'martial_arts'>(
    initialSport ||
    (data.onboarding?.focusAreas.includes('boxing')
      ? 'boxing'
      : data.onboarding?.focusAreas.includes('wrestling')
      ? 'wrestling'
      : 'martial_arts')
  );
  const [type, setType] = useState<'sparring' | 'pad_work' | 'technique' | 'conditioning' | 'sprints'>('technique');
  const [duration, setDuration] = useState<string>('60');
  const [rounds, setRounds] = useState<string>('');
  const [intensity, setIntensity] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [practicedTechniques, setPracticedTechniques] = useState<string[]>([]);

  const today = new Date().toISOString().split('T')[0];

  const techniques = sport === 'boxing' ? BOXING_TECHNIQUES : sport === 'wrestling' ? WRESTLING_TECHNIQUES : MARTIAL_ARTS_TECHNIQUES;

  const toggleTechnique = (techName: string) => {
    setPracticedTechniques((prev) =>
      prev.includes(techName) ? prev.filter((t) => t !== techName) : [...prev, techName]
    );
  };

  const handleLog = async () => {
    setSaving(true);
    setSuccess(false);

    const session: SportSession = {
      id: crypto.randomUUID(),
      sport,
      type,
      date: today,
      durationMinutes: parseInt(duration) || 60,
      rounds: rounds ? parseInt(rounds) : undefined,
      intensity,
      notes: notes || undefined,
    };

    // Update technique checklists with practiced techniques
    const existingChecklists = data.techniqueChecklists.filter((c) => c.sport !== sport);
    const newChecklist = {
      sport,
      techniques: techniques.map((t) => ({
        name: t.name,
        lastPracticed: practicedTechniques.includes(t.name) ? today : data.techniqueChecklists
          .find((c) => c.sport === sport)
          ?.techniques.find((et) => et.name === t.name)?.lastPracticed,
      })),
    };

    await updateData({
      sportSessions: [...data.sportSessions, session],
      techniqueChecklists: [...existingChecklists, newChecklist],
    });

    setSaving(false);
    setSuccess(true);
    setNotes('');
    setDuration('60');
    setRounds('');
    setPracticedTechniques([]);

    setTimeout(() => setSuccess(false), 1500);
  };

  const sportLabel = sport === 'martial_arts' ? 'Martial Arts' : sport.charAt(0).toUpperCase() + sport.slice(1);

  return (
    <div className="space-y-6">
      <h2 className="font-serif italic text-2xl text-white">{sportLabel} Session</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Sport</label>
          <div className="grid grid-cols-3 gap-2">
            {(['boxing', 'wrestling', 'martial_arts'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSport(s)}
                className={`py-2 text-xs font-mono border transition-all ${
                  sport === s ? 'bg-brass-500/10 border-brass-500 text-white' : 'border-ink-600 text-gray-400'
                }`}
              >
                {s === 'martial_arts' ? 'Martial Arts' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Session Type</label>
          <div className="grid grid-cols-2 gap-2">
            {(['sparring', 'pad_work', 'technique', 'conditioning', 'sprints'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`py-2 text-xs font-mono border transition-all ${
                  type === t ? 'bg-brass-500/10 border-brass-500 text-white' : 'border-ink-600 text-gray-400'
                }`}
              >
                {t.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Duration (min)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="input"
              placeholder="60"
              min="1"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Rounds</label>
            <input
              type="number"
              value={rounds}
              onChange={(e) => setRounds(e.target.value)}
              className="input"
              placeholder="Optional"
              min="0"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Intensity</label>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((level) => (
              <button
                key={level}
                onClick={() => setIntensity(level as 1 | 2 | 3 | 4 | 5)}
                className={`py-2 text-sm font-mono border transition-all ${
                  intensity === level
                    ? level <= 2
                      ? 'bg-clay-500/20 border-clay-500 text-clay-400'
                      : level >= 4
                      ? 'bg-brass-500/20 border-brass-500 text-brass-400'
                      : 'bg-ink-600 border-ink-500 text-white'
                    : 'border-ink-600 text-gray-400'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="input min-h-[80px]"
            placeholder="How was the session?"
          />
        </div>

        <button
          onClick={handleLog}
          disabled={saving || !duration}
          className="btn btn-primary w-full"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : success ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Logged!
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Log Session
            </>
          )}
        </button>
      </div>

      <div className="card p-4 mt-6">
        <h3 className="font-serif italic text-lg text-white mb-3">Technique Checklist</h3>
        <p className="text-xs text-gray-500 mb-3">Tap to mark as practiced today</p>
        <div className="space-y-2">
          {techniques.map((tech, i) => {
            const isPracticed = practicedTechniques.includes(tech.name);
            const checklist = data.techniqueChecklists.find((c) => c.sport === sport);
            const lastPracticed = checklist?.techniques.find((t) => t.name === tech.name)?.lastPracticed;

            return (
              <button
                key={i}
                onClick={() => toggleTechnique(tech.name)}
                className={`w-full flex items-center justify-between p-3 border transition-all ${
                  isPracticed
                    ? 'bg-success-500/10 border-success-500'
                    : 'bg-ink-700/50 border-ink-600 hover:bg-ink-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 border flex items-center justify-center ${
                    isPracticed ? 'bg-success-500 border-success-500' : 'border-ink-500'
                  }`}>
                    {isPracticed && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`text-sm ${isPracticed ? 'text-success-400' : 'text-gray-300'}`}>
                    {tech.name}
                  </span>
                </div>
                {lastPracticed && lastPracticed !== today && (
                  <span className="text-xs text-gray-500">Last: {lastPracticed}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function NutritionLogger({ data, updateData }: { data: AppData; updateData: LogTabProps['updateData'] }) {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState<string>('');
  const [protein, setProtein] = useState<string>('');
  const [carbs, setCarbs] = useState<string>('');
  const [fat, setFat] = useState<string>('');
  const [meal, setMeal] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const todaysFood = data.foodLog.filter((f) => f.date === today);
  const totalCalories = todaysFood.reduce((sum, f) => sum + f.calories, 0);
  const totalProtein = todaysFood.reduce((sum, f) => sum + f.protein, 0);

  const handleLog = async () => {
    if (!name || !calories) return;
    setSaving(true);
    setSuccess(false);

    const entry: FoodEntry = {
      id: crypto.randomUUID(),
      date: today,
      name,
      calories: parseInt(calories) || 0,
      protein: parseInt(protein) || 0,
      carbs: parseInt(carbs) || 0,
      fat: parseInt(fat) || 0,
      meal,
    };

    await updateData({
      foodLog: [...data.foodLog, entry],
    });

    setSaving(false);
    setSuccess(true);
    setName('');
    setCalories('');
    setProtein('');
    setCarbs('');
    setFat('');

    setTimeout(() => setSuccess(false), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="section-header">
        <Apple className="section-icon" />
        <h2 className="section-title">Nutrition Log</h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="card p-4 text-center">
          <div className="stat-value">{totalCalories}</div>
          <div className="stat-label mt-1">Calories</div>
          <div className="text-xs text-gray-500 mt-1">/ {data.nutritionGoals.calorieTarget}</div>
          <div className="progress-bar mt-3">
            <div
              className="progress-bar-fill"
              style={{ width: `${Math.min((totalCalories / data.nutritionGoals.calorieTarget) * 100, 100)}%` }}
            />
          </div>
        </div>
        <div className="card p-4 text-center">
          <div className="stat-value">{totalProtein}g</div>
          <div className="stat-label mt-1">Protein</div>
          <div className="text-xs text-gray-500 mt-1">/ {data.nutritionGoals.proteinTarget}g</div>
          <div className="progress-bar mt-3">
            <div
              className="progress-bar-fill"
              style={{ width: `${Math.min((totalProtein / data.nutritionGoals.proteinTarget) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="card p-4 space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Meal</label>
          <div className="grid grid-cols-4 gap-2">
            {['breakfast', 'lunch', 'dinner', 'snack'].map((m) => (
              <button
                key={m}
                onClick={() => setMeal(m as typeof meal)}
                className={`py-2 text-xs font-mono border transition-all ${
                  meal === m
                    ? 'bg-brass-500/10 border-brass-500 text-white'
                    : 'border-ink-600 text-gray-400'
                }`}
              >
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Food Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
            placeholder="e.g. Chicken Breast"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Calories</label>
            <input
              type="number"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="input"
              placeholder="kcal"
              min="0"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Protein (g)</label>
            <input
              type="number"
              value={protein}
              onChange={(e) => setProtein(e.target.value)}
              className="input"
              placeholder="g"
              min="0"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Carbs (g)</label>
            <input
              type="number"
              value={carbs}
              onChange={(e) => setCarbs(e.target.value)}
              className="input"
              placeholder="g"
              min="0"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Fat (g)</label>
            <input
              type="number"
              value={fat}
              onChange={(e) => setFat(e.target.value)}
              className="input"
              placeholder="g"
              min="0"
            />
          </div>
        </div>

        <button
          onClick={handleLog}
          disabled={saving || !name || !calories}
          className="btn btn-primary w-full"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : success ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Added!
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 mr-2" />
              Add Food
            </>
          )}
        </button>
      </div>

      {todaysFood.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs uppercase tracking-wider text-gray-500">Today's Log</h3>
          {todaysFood.map((food) => (
            <div key={food.id} className="card p-3 flex items-center justify-between">
              <div>
                <div className="font-mono text-sm text-white">{food.name}</div>
                <div className="text-xs text-gray-500">{food.meal}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm text-brass-400">{food.calories} kcal</div>
                <div className="text-xs text-gray-500">{food.protein}g protein</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MobilityLogger({ data, updateData }: { data: AppData; updateData: LogTabProps['updateData'] }) {
  const [selectedRoutine, setSelectedRoutine] = useState<string | null>(null);
  const [duration, setDuration] = useState<string>('15');
  const [completed, setCompleted] = useState(true);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const routine = MOBILITY_ROUTINES.find((r) => r.id === selectedRoutine);

  const handleLog = async () => {
    if (!selectedRoutine) return;
    setSaving(true);
    setSuccess(false);

    const log: MobilityLog = {
      routineId: selectedRoutine,
      date: today,
      durationMinutes: parseInt(duration) || 15,
      completed,
      notes: notes || undefined,
    };

    await updateData({
      mobilityLogs: [...data.mobilityLogs, log],
    });

    setSaving(false);
    setSuccess(true);
    setNotes('');
    setSelectedRoutine(null);
    setDuration('15');

    setTimeout(() => setSuccess(false), 1500);
  };

  if (!selectedRoutine) {
    return (
      <div className="space-y-6">
        <div className="section-header">
          <StretchVertical className="section-icon" />
          <h2 className="section-title">Mobility Routine</h2>
        </div>
        <p className="text-sm text-gray-400">
          Mobility and posture work for injury prevention and movement quality.
        </p>
        <div className="space-y-3">
          {MOBILITY_ROUTINES.map((r, i) => (
            <button
              key={r.id}
              onClick={() => setSelectedRoutine(r.id)}
              className="card-interactive w-full p-4 text-left"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-sm text-white">{r.name}</div>
                  <div className="text-xs text-gray-500 mt-1">Focus: {r.focus.replace('_', ' ')}</div>
                </div>
                <div className="text-xs text-gray-500">{r.stretches.length} exercises</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-serif italic text-2xl text-white">{routine?.name}</h2>
        <button onClick={() => setSelectedRoutine(null)} className="text-gray-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3">
        {routine?.stretches.map((stretch, i) => (
          <div key={i} className="card p-4 flex items-center justify-between">
            <div>
              <div className="font-mono text-sm text-white">{stretch.name}</div>
              <div className="text-xs text-gray-500">{stretch.duration}</div>
            </div>
            <div className="w-5 h-5 bg-success-500/20 border border-success-500 flex items-center justify-center">
              <Check className="w-3 h-3 text-success-400" />
            </div>
          </div>
        ))}
      </div>

      <div className="card p-4 space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
            Duration (min)
          </label>
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="input"
            min="1"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="input min-h-[80px]"
            placeholder="How did it feel?"
          />
        </div>

        <button
          onClick={handleLog}
          disabled={saving}
          className="btn btn-primary w-full"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : success ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Complete!
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Complete Routine
            </>
          )}
        </button>
      </div>
    </div>
  );
}
