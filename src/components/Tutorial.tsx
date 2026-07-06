import { useState, useEffect } from 'react';
import { AppData } from '../types';
import {
  X,
  ChevronRight,
  ChevronLeft,
  Activity,
  Dumbbell,
  Swords,
  Apple,
  Battery,
  Target,
  ListChecks,
  TrendingUp,
  Settings,
  Sparkles,
  StretchVertical,
} from 'lucide-react';

interface TutorialProps {
  data: AppData;
  onComplete: () => void;
  onSkip: () => void;
  forceStep?: number;
}

interface TutorialStep {
  title: string;
  content: React.ReactNode;
  icon: typeof Activity;
}

export function Tutorial({ data, onComplete, onSkip, forceStep }: TutorialProps) {
  const [currentStep, setCurrentStep] = useState(forceStep ?? 0);
  const focusAreas = data.onboarding?.focusAreas || [];

  const steps: TutorialStep[] = [
    // Step 0: Welcome
    {
      title: 'Welcome to Apex',
      icon: Sparkles,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            Your complete training companion for calisthenics, strength training, combat sports, mobility, and nutrition — all in one place.
          </p>
          <p className="text-gray-400 text-sm leading-relaxed">
            Based on your selected focus areas, you'll only see the modules relevant to your training. No clutter, no noise — just what you need.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="px-3 py-1 text-xs font-mono bg-brass-500/10 text-brass-400 border border-brass-500/30"
              >
                {area.replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
              </span>
            ))}
          </div>
        </div>
      ),
    },
    // Step 1: Today Tab
    {
      title: 'Daily Check-in',
      icon: Battery,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            Start each day with an energy check-in. Select Low, Normal, or High based on how you're feeling.
          </p>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your energy level influences the day's suggested training — from heavy compound days when you're firing on all cylinders, to recovery-focused sessions when you need to dial it back.
          </p>
          <div className="bg-ink-800/50 border border-ink-700 p-4 space-y-3">
            <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">Your Quick-Log Actions</p>
            {focusAreas.includes('calisthenics') && (
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Activity className="w-4 h-4 text-clay-400" />
                <span>Log Skill Session</span>
              </div>
            )}
            {(focusAreas.includes('gym_strength') || focusAreas.includes('bodybuilding') || focusAreas.includes('general_fitness') || focusAreas.includes('fat_loss')) && (
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Dumbbell className="w-4 h-4 text-clay-400" />
                <span>Start Workout</span>
              </div>
            )}
            {focusAreas.includes('boxing') && (
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Swords className="w-4 h-4 text-clay-400" />
                <span>Log Boxing Session</span>
              </div>
            )}
            {focusAreas.includes('wrestling') && (
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Swords className="w-4 h-4 text-clay-400" />
                <span>Log Wrestling Session</span>
              </div>
            )}
            {focusAreas.includes('martial_arts') && (
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Swords className="w-4 h-4 text-clay-400" />
                <span>Log Martial Arts Session</span>
              </div>
            )}
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <Apple className="w-4 h-4 text-clay-400" />
              <span>Log Meal</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <StretchVertical className="w-4 h-4 text-clay-400" />
              <span>Log Mobility Session</span>
            </div>
          </div>
        </div>
      ),
    },
    // Step 2: Log Tab
    {
      title: 'Record Your Training',
      icon: ListChecks,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            After training, head to the Log tab to record the details. Track your progress over time and see the gains stack up.
          </p>
          <div className="space-y-3 mt-4">
            {(focusAreas.includes('gym_strength') || focusAreas.includes('bodybuilding') || focusAreas.includes('general_fitness') || focusAreas.includes('fat_loss')) && (
              <div className="bg-ink-800/50 border border-ink-700 p-3">
                <div className="font-mono text-sm text-white mb-1">Gym Sessions</div>
                <p className="text-xs text-gray-500">Log sets, reps, weight for each exercise. See progressive overload in action.</p>
              </div>
            )}
            {focusAreas.includes('calisthenics') && (
              <div className="bg-ink-800/50 border border-ink-700 p-3">
                <div className="font-mono text-sm text-white mb-1">Calisthenics Skills</div>
                <p className="text-xs text-gray-500">Track hold times, reps, and progression steps for each skill.</p>
              </div>
            )}
            {(focusAreas.includes('boxing') || focusAreas.includes('wrestling') || focusAreas.includes('martial_arts')) && (
              <div className="bg-ink-800/50 border border-ink-700 p-3">
                <div className="font-mono text-sm text-white mb-1">Sport Sessions</div>
                <p className="text-xs text-gray-500">Log duration, rounds, intensity. Mark techniques as practiced.</p>
              </div>
            )}
          </div>
        </div>
      ),
    },
    // Step 3: Progress Tab
    {
      title: 'Track Your Progress',
      icon: TrendingUp,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            The Progress tab shows your training history, skill ladders, and personal records — everything you need to stay motivated and on track.
          </p>
          <div className="space-y-3 mt-4">
            {focusAreas.includes('calisthenics') && (
              <div className="bg-ink-800/50 border border-ink-700 p-3">
                <div className="font-mono text-sm text-white mb-1">Skill Ladders</div>
                <p className="text-xs text-gray-500">Visual progression from beginner steps to advanced holds.</p>
              </div>
            )}
            {(focusAreas.includes('gym_strength') || focusAreas.includes('bodybuilding') || focusAreas.includes('general_fitness') || focusAreas.includes('fat_loss')) && (
              <div className="bg-ink-800/50 border border-ink-700 p-3">
                <div className="font-mono text-sm text-white mb-1">Progressive Overload</div>
                <p className="text-xs text-gray-500">Track weight increases over time. See your PRs for each lift.</p>
              </div>
            )}
            {(focusAreas.includes('boxing') || focusAreas.includes('wrestling') || focusAreas.includes('martial_arts')) && (
              <div className="bg-ink-800/50 border border-ink-700 p-3">
                <div className="font-mono text-sm text-white mb-1">Weekly Volume & Techniques</div>
                <p className="text-xs text-gray-500">See sessions per week, total minutes, and technique checklists.</p>
              </div>
            )}
          </div>
        </div>
      ),
    },
    // Step 4: Settings Tab
    {
      title: 'Customize Your Setup',
      icon: Settings,
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed">
            In Settings you can fine-tune your experience, manage your data, or restart whenever you want.
          </p>
          <div className="space-y-2 mt-4">
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-2 h-2 bg-brass-400" />
              <span>Replay this guide anytime</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-2 h-2 bg-brass-400" />
              <span>Update your focus areas</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-2 h-2 bg-brass-400" />
              <span>Adjust nutrition targets</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-2 h-2 bg-brass-400" />
              <span>Clear history or reset everything</span>
            </div>
          </div>
        </div>
      ),
    },
    // Step 5: Finish
    {
      title: 'Ready to Train',
      icon: Target,
      content: (
        <div className="space-y-4 text-center">
          <div className="w-16 h-16 mx-auto bg-brass-500/20 border border-brass-500 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-brass-400" />
          </div>
          <p className="text-gray-300 leading-relaxed">
            You're all set. Your training journey starts now.
          </p>
          <p className="text-gray-400 text-sm">
            Choose your first workout, check in with your energy level, or explore the app at your own pace.
          </p>
        </div>
      ),
    },
  ];

  const totalSteps = steps.length;
  const isLastStep = currentStep === totalSteps - 1;
  const isFirstStep = currentStep === 0;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (!isFirstStep) {
      setCurrentStep((s) => s - 1);
    }
  };

  const StepIcon = steps[currentStep].icon;

  // If forceStep is provided, use it
  useEffect(() => {
    if (forceStep !== undefined) {
      setCurrentStep(forceStep);
    }
  }, [forceStep]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-ink-900 border border-ink-700 border-b-0 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brass-500/20 border border-brass-500/50 flex items-center justify-center">
              <StepIcon className="w-4 h-4 text-brass-400" />
            </div>
            <div className="flex gap-1.5">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 transition-colors ${
                    i === currentStep ? 'bg-brass-400' : i < currentStep ? 'bg-brass-600' : 'bg-ink-600'
                  }`}
                />
              ))}
            </div>
          </div>
          <button
            onClick={onSkip}
            className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            Skip
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          <h2 className="font-serif italic text-2xl text-white mb-6">
            {steps[currentStep].title}
          </h2>
          {steps[currentStep].content}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-ink-700">
          <button
            onClick={handleBack}
            disabled={isFirstStep}
            className={`btn btn-ghost flex items-center gap-2 ${
              isFirstStep ? 'opacity-0 pointer-events-none' : ''
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <button
            onClick={handleNext}
            className="btn btn-primary flex items-center gap-2"
          >
            <span>{isLastStep ? 'Start Training' : 'Next'}</span>
            {!isLastStep && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
