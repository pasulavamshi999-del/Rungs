import { useState } from 'react';
import { FocusArea, Gender, OnboardingData, SplitStyle } from '../types';
import {
  Dumbbell,
  Heart,
  Target,
  Flame,
  Swords,
  CircleDot,
  Activity,
  BarChart3,
  ChevronRight,
  Check,
} from 'lucide-react';

const FOCUS_AREAS: { id: FocusArea; label: string; icon: typeof Dumbbell; description: string }[] = [
  { id: 'calisthenics', label: 'Calisthenics', icon: Activity, description: 'Bodyweight skill progressions' },
  { id: 'bodybuilding', label: 'Bodybuilding', icon: Dumbbell, description: 'Muscle building programs' },
  { id: 'general_fitness', label: 'General Fitness', icon: Heart, description: 'Overall health & conditioning' },
  { id: 'fat_loss', label: 'Fat Loss', icon: Flame, description: 'Weight loss focused training' },
  { id: 'boxing', label: 'Boxing', icon: CircleDot, description: 'Boxing training & technique' },
  { id: 'wrestling', label: 'Wrestling', icon: Target, description: 'Wrestling skills & conditioning' },
  { id: 'martial_arts', label: 'Martial Arts', icon: Swords, description: 'Karate, MMA, etc.' },
  { id: 'gym_strength', label: 'Gym/Strength', icon: BarChart3, description: 'Heavy lifting & power' },
];

interface OnboardingProps {
  onComplete: (data: OnboardingData) => void;
  onSkip?: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [selectedAreas, setSelectedAreas] = useState<FocusArea[]>([]);
  const [gender, setGender] = useState<Gender | null>(null);
  const [splitStyle, setSplitStyle] = useState<SplitStyle>('ppl_6day');
  const needsSplitSelection = selectedAreas.includes('gym_strength') || selectedAreas.includes('bodybuilding');
  const needsProgramSelection = selectedAreas.includes('general_fitness') || selectedAreas.includes('fat_loss');

  const toggleArea = (area: FocusArea) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const totalSteps = (needsSplitSelection || needsProgramSelection) ? 3 : 2;

  const handleNext = () => {
    if (step === 0 && selectedAreas.length > 0) {
      setStep(1);
    } else if (step === 1 && gender) {
      if (needsSplitSelection || needsProgramSelection) {
        setStep(2);
      } else {
        onComplete({
          focusAreas: selectedAreas,
          gender,
          splitStyle: needsSplitSelection ? splitStyle : undefined,
          completedAt: new Date().toISOString(),
        });
      }
    } else if (step === 2 && (needsSplitSelection || needsProgramSelection)) {
      onComplete({
        focusAreas: selectedAreas,
        gender,
        splitStyle: needsSplitSelection ? splitStyle : splitStyle,
        completedAt: new Date().toISOString(),
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col px-6 py-8">
      <div className="flex-1 max-w-md mx-auto w-full">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs uppercase tracking-wider text-gray-500">Setup</span>
            <span className="text-xs font-mono text-brass-400">{step + 1}/{totalSteps}</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Focus Areas */}
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif italic text-3xl sm:text-4xl text-white mb-2">
                Select Your Focus
              </h1>
              <p className="text-gray-400">Choose the areas you want to track</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {FOCUS_AREAS.map((area) => {
                const Icon = area.icon;
                const isSelected = selectedAreas.includes(area.id);
                return (
                  <button
                    key={area.id}
                    onClick={() => toggleArea(area.id)}
                    className={`relative p-4 text-left border transition-all ${
                      isSelected
                        ? 'bg-brass-500/10 border-brass-500'
                        : 'bg-ink-800/50 border-ink-600 hover:border-ink-500'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2">
                        <Check className="w-4 h-4 text-brass-400" />
                      </div>
                    )}
                    <Icon className={`w-6 h-6 mb-2 ${isSelected ? 'text-brass-400' : 'text-gray-400'}`} />
                    <div className={`font-mono text-sm font-medium ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                      {area.label}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{area.description}</div>
                  </button>
                );
              })}
            </div>

            {selectedAreas.length === 0 && (
              <p className="text-center text-sm text-rust-400">Select at least one focus area</p>
            )}
          </div>
        )}

        {/* Step 2: Gender */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif italic text-3xl sm:text-4xl text-white mb-2">
                Personalize
              </h1>
              <p className="text-gray-400">
                This helps us suggest better starting programs
              </p>
            </div>

            <div className="space-y-3">
              {(['male', 'female', 'other'] as Gender[]).map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g)}
                  className={`w-full p-4 text-left border transition-all ${
                    gender === g
                      ? 'bg-brass-500/10 border-brass-500'
                      : 'bg-ink-800/50 border-ink-600 hover:border-ink-500'
                  }`}
                >
                  <div className={`font-mono text-sm font-medium ${gender === g ? 'text-white' : 'text-gray-300'}`}>
                    {g.charAt(0).toUpperCase() + g.slice(1)}
                  </div>
                </button>
              ))}
            </div>

            <p className="text-xs text-gray-500 italic">
              This only affects suggested programs and never restricts access to features
            </p>
          </div>
        )}

        {/* Step 3: Program/Split Selection */}
        {step === 2 && (needsSplitSelection || needsProgramSelection) && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif italic text-3xl sm:text-4xl text-white mb-2">
                Choose Your Program
              </h1>
              <p className="text-gray-400">
                {needsSplitSelection ? 'How do you want to organize your training?' : 'Select a training style that fits your goals'}
              </p>
            </div>

            <div className="space-y-3">
              {/* Gym/Strength/Bodybuilding options */}
              {needsSplitSelection && (
                <>
                  <button
                    onClick={() => setSplitStyle('ppl_6day')}
                    className={`w-full p-4 text-left border transition-all ${
                      splitStyle === 'ppl_6day'
                        ? 'bg-brass-500/10 border-brass-500'
                        : 'bg-ink-800/50 border-ink-600 hover:border-ink-500'
                    }`}
                  >
                    <div className={`font-mono text-sm font-medium ${splitStyle === 'ppl_6day' ? 'text-white' : 'text-gray-300'}`}>
                      6-Day PPL Split
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Push/Pull/Legs twice per week - maximum frequency
                    </div>
                  </button>
                  <button
                    onClick={() => setSplitStyle('bro_split')}
                    className={`w-full p-4 text-left border transition-all ${
                      splitStyle === 'bro_split'
                        ? 'bg-brass-500/10 border-brass-500'
                        : 'bg-ink-800/50 border-ink-600 hover:border-ink-500'
                    }`}
                  >
                    <div className={`font-mono text-sm font-medium ${splitStyle === 'bro_split' ? 'text-white' : 'text-gray-300'}`}>
                      5-Day Bro Split
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Chest/Back/Shoulders/Legs/Arms
                    </div>
                  </button>
                </>
              )}

              {/* General Fitness options */}
              {selectedAreas.includes('general_fitness') && !needsSplitSelection && (
                <>
                  <button
                    onClick={() => setSplitStyle('full_body_strength')}
                    className={`w-full p-4 text-left border transition-all ${
                      splitStyle === 'full_body_strength'
                        ? 'bg-brass-500/10 border-brass-500'
                        : 'bg-ink-800/50 border-ink-600 hover:border-ink-500'
                    }`}
                  >
                    <div className={`font-mono text-sm font-medium ${splitStyle === 'full_body_strength' ? 'text-white' : 'text-gray-300'}`}>
                      3-Day Full Body
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Full body workouts 3x per week for overall fitness
                    </div>
                  </button>
                  <button
                    onClick={() => setSplitStyle('upper_lower')}
                    className={`w-full p-4 text-left border transition-all ${
                      splitStyle === 'upper_lower'
                        ? 'bg-brass-500/10 border-brass-500'
                        : 'bg-ink-800/50 border-ink-600 hover:border-ink-500'
                    }`}
                  >
                    <div className={`font-mono text-sm font-medium ${splitStyle === 'upper_lower' ? 'text-white' : 'text-gray-300'}`}>
                      4-Day Upper/Lower
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Upper/Lower split for balanced development
                    </div>
                  </button>
                </>
              )}

              {/* Fat Loss options */}
              {selectedAreas.includes('fat_loss') && !needsSplitSelection && (
                <>
                  <button
                    onClick={() => setSplitStyle('fat_loss_circuit')}
                    className={`w-full p-4 text-left border transition-all ${
                      splitStyle === 'fat_loss_circuit'
                        ? 'bg-brass-500/10 border-brass-500'
                        : 'bg-ink-800/50 border-ink-600 hover:border-ink-500'
                    }`}
                  >
                    <div className={`font-mono text-sm font-medium ${splitStyle === 'fat_loss_circuit' ? 'text-white' : 'text-gray-300'}`}>
                      4-Day Circuit Training
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      High-intensity circuits for maximum calorie burn
                    </div>
                  </button>
                  <button
                    onClick={() => setSplitStyle('upper_lower')}
                    className={`w-full p-4 text-left border transition-all ${
                      splitStyle === 'upper_lower'
                        ? 'bg-brass-500/10 border-brass-500'
                        : 'bg-ink-800/50 border-ink-600 hover:border-ink-500'
                    }`}
                  >
                    <div className={`font-mono text-sm font-medium ${splitStyle === 'upper_lower' ? 'text-white' : 'text-gray-300'}`}>
                      4-Day Upper/Lower + Cardio
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Strength training plus conditioning sessions
                    </div>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="max-w-md mx-auto w-full mt-8">
        <button
          onClick={handleNext}
          disabled={
            step === 0 ? selectedAreas.length === 0 :
            step === 1 ? !gender :
            false
          }
          className="btn btn-primary w-full group"
        >
          <span>{step === totalSteps - 1 ? 'Get Started' : 'Continue'}</span>
          <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
