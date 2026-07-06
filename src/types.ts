export type FocusArea =
  | 'calisthenics'
  | 'bodybuilding'
  | 'general_fitness'
  | 'fat_loss'
  | 'boxing'
  | 'wrestling'
  | 'martial_arts'
  | 'gym_strength';

export type Gender = 'male' | 'female' | 'other';

export type EnergyLevel = 'low' | 'normal' | 'high';

export type SplitStyle = 'ppl_6day' | 'bro_split';

export interface OnboardingData {
  focusAreas: FocusArea[];
  gender: Gender;
  splitStyle?: SplitStyle;
  completedAt: string;
}

export interface CalisthenicsSkill {
  name: string;
  steps: string[];
  category: 'push' | 'pull' | 'legs' | 'core';
}

export interface CalisthenicsProgress {
  skillName: string;
  currentStep: number;
  bestHoldTime: number | null;
  bestReps: number | null;
  sessions: CalisthenicsSession[];
}

export interface CalisthenicsSession {
  date: string;
  step: number;
  holdTime: number | null;
  reps: number | null;
  notes?: string;
}

export interface WorkoutProgram {
  id: string;
  name: string;
  description: string;
  goal: 'muscle_gain' | 'general_fitness' | 'fat_loss';
  split: 'ppl' | 'upper_lower' | 'full_body';
  days: WorkoutDay[];
}

export interface WorkoutDay {
  name: string;
  exercises: WorkoutExercise[];
}

export interface WorkoutExercise {
  name: string;
  sets: number;
  reps: string;
  restSeconds: number;
  notes?: string;
}

export interface WorkoutLog {
  date: string;
  programId: string;
  dayName: string;
  exercises: ExerciseLogEntry[];
  notes?: string;
}

export interface ExerciseLogEntry {
  name: string;
  sets: ExerciseSet[];
}

export interface ExerciseSet {
  reps: number;
  weight: number | null;
  completed: boolean;
}

export interface SportSession {
  id: string;
  sport: 'boxing' | 'wrestling' | 'martial_arts';
  type: 'sparring' | 'pad_work' | 'technique' | 'conditioning' | 'sprints';
  date: string;
  durationMinutes: number;
  rounds?: number;
  intensity: 1 | 2 | 3 | 4 | 5;
  notes?: string;
}

export interface TechniqueChecklist {
  sport: 'boxing' | 'wrestling' | 'martial_arts';
  techniques: TechniqueItem[];
}

export interface TechniqueItem {
  name: string;
  lastPracticed?: string;
}

export interface MobilityRoutine {
  id: string;
  name: string;
  focus: 'shoulders' | 'hips' | 'spine' | 'full_body';
  stretches: StretchExercise[];
}

export interface StretchExercise {
  name: string;
  duration: string;
  notes?: string;
}

export interface MobilityLog {
  routineId: string;
  date: string;
  durationMinutes: number;
  completed: boolean;
  notes?: string;
}

export interface FoodEntry {
  id: string;
  date: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface NutritionGoals {
  calorieTarget: number;
  proteinTarget: number;
  carbTarget: number;
  fatTarget: number;
}

export interface EnergyCheckIn {
  date: string;
  energyLevel: EnergyLevel;
  suggestion?: string;
}

export interface AppData {
  onboarding: OnboardingData | null;
  tutorialSeen: boolean;
  calisthenicsProgress: Record<string, CalisthenicsProgress>;
  workoutLogs: WorkoutLog[];
  activeProgramId: string | null;
  sportSessions: SportSession[];
  techniqueChecklists: TechniqueChecklist[];
  mobilityLogs: MobilityLog[];
  foodLog: FoodEntry[];
  nutritionGoals: NutritionGoals;
  energyCheckIns: EnergyCheckIn[];
}

export const DEFAULT_APP_DATA: AppData = {
  onboarding: null,
  tutorialSeen: false,
  calisthenicsProgress: {},
  workoutLogs: [],
  activeProgramId: null,
  sportSessions: [],
  techniqueChecklists: [],
  mobilityLogs: [],
  foodLog: [],
  nutritionGoals: {
    calorieTarget: 2000,
    proteinTarget: 150,
    carbTarget: 250,
    fatTarget: 65,
  },
  energyCheckIns: [],
};

export const CALISTHENICS_SKILLS: CalisthenicsSkill[] = [
  {
    name: 'Planche',
    category: 'push',
    steps: [
      'Frog Stand (hold 30s)',
      'Tuck Planche (hold 15s)',
      'Advanced Tuck Planche (hold 15s)',
      'Straddle Planche (hold 10s)',
      'Full Planche (hold 5s)',
    ],
  },
  {
    name: 'Front Lever',
    category: 'pull',
    steps: [
      'Tuck Front Lever (hold 20s)',
      'Advanced Tuck Front Lever (hold 15s)',
      'Single-Leg Front Lever (hold 10s)',
      'Straddle Front Lever (hold 10s)',
      'Full Front Lever (hold 5s)',
    ],
  },
  {
    name: 'Handstand',
    category: 'push',
    steps: [
      'Wall Handstand (hold 60s)',
      'Chest-to-Wall Handstand (hold 45s)',
      'Freestanding Attempt (kick-up)',
      'Freestanding Handstand (hold 10s+)',
    ],
  },
  {
    name: 'Pistol Squat',
    category: 'legs',
    steps: [
      'Assisted Pistol Squat (hold pole)',
      'Box Pistol Squat (to box)',
      'Eccentric Pistol Squat',
      'Full Pistol Squat (each leg)',
    ],
  },
  {
    name: 'Muscle-Up',
    category: 'pull',
    steps: [
      'Pull-ups (10 clean reps)',
      'High Pull-ups (to chest)',
      'Straight Bar Dips (10 reps)',
      'Transition Practice (slow)',
      'Muscle-Up (kipping)',
      'Strict Muscle-Up',
    ],
  },
  {
    name: 'L-Sit',
    category: 'core',
    steps: [
      'Floor L-Sit (feet supported, hold 20s)',
      'Floor L-Sit (feet hovering, hold 10s)',
      'Parallette L-Sit (hold 20s)',
      'L-Sit to V-Sit transition',
    ],
  },
  {
    name: 'Dragon Flag',
    category: 'core',
    steps: [
      'Eccentric Dragon Flag (lower slowly)',
      'Dragon Flag hold at bottom',
      'Single leg Dragon Flag',
      'Full Dragon Flag',
    ],
  },
  {
    name: 'Back Lever',
    category: 'pull',
    steps: [
      'German Hang (hold 30s)',
      'Tuck Back Lever (hold 15s)',
      'Advanced Tuck Back Lever (hold 10s)',
      'Straddle Back Lever (hold 5s)',
      'Full Back Lever (hold 5s)',
    ],
  },
];

export const WORKOUT_PROGRAMS: WorkoutProgram[] = [
  {
    id: 'ppl_beginner',
    name: 'Push/Pull/Legs - Beginner',
    description: 'Classic 3-day split for building strength and muscle',
    goal: 'muscle_gain',
    split: 'ppl',
    days: [
      {
        name: 'Push',
        exercises: [
          { name: 'Bench Press', sets: 4, reps: '8-10', restSeconds: 180 },
          { name: 'Overhead Press', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', restSeconds: 90 },
          { name: 'Tricep Pushdowns', sets: 3, reps: '12-15', restSeconds: 60 },
          { name: 'Lateral Raises', sets: 3, reps: '12-15', restSeconds: 60 },
        ],
      },
      {
        name: 'Pull',
        exercises: [
          { name: 'Deadlift', sets: 4, reps: '6-8', restSeconds: 180 },
          { name: 'Barbell Rows', sets: 4, reps: '8-10', restSeconds: 120 },
          { name: 'Lat Pulldowns', sets: 3, reps: '10-12', restSeconds: 90 },
          { name: 'Face Pulls', sets: 3, reps: '15-20', restSeconds: 60 },
          { name: 'Bicep Curls', sets: 3, reps: '10-12', restSeconds: 60 },
        ],
      },
      {
        name: 'Legs',
        exercises: [
          { name: 'Squats', sets: 4, reps: '8-10', restSeconds: 180 },
          { name: 'Romanian Deadlift', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Leg Press', sets: 3, reps: '10-12', restSeconds: 90 },
          { name: 'Leg Curls', sets: 3, reps: '10-12', restSeconds: 60 },
          { name: 'Calf Raises', sets: 4, reps: '12-15', restSeconds: 60 },
        ],
      },
    ],
  },
  {
    id: 'full_body_strength',
    name: 'Full Body Strength',
    description: '3x per week full body for general strength',
    goal: 'general_fitness',
    split: 'full_body',
    days: [
      {
        name: 'Workout A',
        exercises: [
          { name: 'Squats', sets: 3, reps: '8-10', restSeconds: 180 },
          { name: 'Bench Press', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Bent Over Rows', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Overhead Press', sets: 3, reps: '8-10', restSeconds: 90 },
          { name: 'Plank', sets: 3, reps: '45s hold', restSeconds: 60 },
        ],
      },
      {
        name: 'Workout B',
        exercises: [
          { name: 'Deadlift', sets: 3, reps: '6-8', restSeconds: 180 },
          { name: 'Incline Bench', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Lat Pulldowns', sets: 3, reps: '10-12', restSeconds: 90 },
          { name: 'Lunges', sets: 3, reps: '10 each leg', restSeconds: 90 },
          { name: 'Hanging Leg Raises', sets: 3, reps: '10-15', restSeconds: 60 },
        ],
      },
    ],
  },
  {
    id: 'fat_loss_circuit',
    name: 'Fat Loss Circuit',
    description: 'High-intensity circuit training for fat loss',
    goal: 'fat_loss',
    split: 'full_body',
    days: [
      {
        name: 'Circuit A',
        exercises: [
          { name: 'Kettlebell Swings', sets: 4, reps: '20', restSeconds: 30 },
          { name: 'Push-ups', sets: 4, reps: '15', restSeconds: 30 },
          { name: 'Goblet Squats', sets: 4, reps: '15', restSeconds: 30 },
          { name: 'Burpees', sets: 4, reps: '10', restSeconds: 30 },
          { name: 'Mountain Climbers', sets: 4, reps: '30', restSeconds: 30 },
        ],
      },
      {
        name: 'Circuit B',
        exercises: [
          { name: 'Jump Squats', sets: 4, reps: '15', restSeconds: 30 },
          { name: 'Dumbbell Thrusters', sets: 4, reps: '12', restSeconds: 30 },
          { name: 'Pull-ups/Inverted Rows', sets: 4, reps: '8-12', restSeconds: 30 },
          { name: 'Box Jumps', sets: 4, reps: '12', restSeconds: 30 },
          { name: 'Plank', sets: 4, reps: '45s hold', restSeconds: 30 },
        ],
      },
    ],
  },
  {
    id: 'upper_lower',
    name: 'Upper/Lower Split',
    description: '4-day split for balanced muscle development',
    goal: 'muscle_gain',
    split: 'upper_lower',
    days: [
      {
        name: 'Upper A',
        exercises: [
          { name: 'Bench Press', sets: 4, reps: '6-8', restSeconds: 180 },
          { name: 'Barbell Rows', sets: 4, reps: '6-8', restSeconds: 180 },
          { name: 'Overhead Press', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Pull-ups', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'EZ Bar Curls', sets: 3, reps: '10-12', restSeconds: 60 },
          { name: 'Tricep Dips', sets: 3, reps: '10-12', restSeconds: 60 },
        ],
      },
      {
        name: 'Lower A',
        exercises: [
          { name: 'Squats', sets: 4, reps: '6-8', restSeconds: 180 },
          { name: 'Romanian Deadlift', sets: 4, reps: '8-10', restSeconds: 120 },
          { name: 'Leg Press', sets: 3, reps: '10-12', restSeconds: 90 },
          { name: 'Leg Curls', sets: 3, reps: '10-12', restSeconds: 60 },
          { name: 'Standing Calf Raises', sets: 4, reps: '12-15', restSeconds: 60 },
        ],
      },
      {
        name: 'Upper B',
        exercises: [
          { name: 'Incline Dumbbell Press', sets: 4, reps: '8-10', restSeconds: 120 },
          { name: 'Weighted Pull-ups', sets: 4, reps: '6-8', restSeconds: 180 },
          { name: 'Dumbbell Shoulder Press', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Cable Rows', sets: 3, reps: '10-12', restSeconds: 90 },
          { name: 'Hammer Curls', sets: 3, reps: '10-12', restSeconds: 60 },
          { name: 'Skull Crushers', sets: 3, reps: '10-12', restSeconds: 60 },
        ],
      },
      {
        name: 'Lower B',
        exercises: [
          { name: 'Deadlift', sets: 4, reps: '5-6', restSeconds: 180 },
          { name: 'Front Squats', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Bulgarian Split Squats', sets: 3, reps: '10 each', restSeconds: 90 },
          { name: 'Leg Extensions', sets: 3, reps: '12-15', restSeconds: 60 },
          { name: 'Seated Calf Raises', sets: 4, reps: '12-15', restSeconds: 60 },
        ],
      },
    ],
  },
  {
    id: 'ppl_6day',
    name: '6-Day PPL',
    description: 'Push/Pull/Legs twice per week for maximum gains',
    goal: 'muscle_gain',
    split: 'ppl',
    days: [
      {
        name: 'Push 1',
        exercises: [
          { name: 'Bench Press', sets: 4, reps: '8-10', restSeconds: 180 },
          { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', restSeconds: 120 },
          { name: 'Overhead Press', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Cable Flyes', sets: 3, reps: '12-15', restSeconds: 60 },
          { name: 'Lateral Raises', sets: 3, reps: '15-20', restSeconds: 60 },
          { name: 'Tricep Pushdowns', sets: 3, reps: '12-15', restSeconds: 60 },
        ],
      },
      {
        name: 'Pull 1',
        exercises: [
          { name: 'Deadlift', sets: 4, reps: '6-8', restSeconds: 180 },
          { name: 'Pull-ups', sets: 4, reps: '8-12', restSeconds: 120 },
          { name: 'Barbell Rows', sets: 3, reps: '8-10', restSeconds: 120 },
          { name: 'Lat Pulldowns', sets: 3, reps: '10-12', restSeconds: 90 },
          { name: 'Face Pulls', sets: 3, reps: '15-20', restSeconds: 60 },
          { name: 'Barbell Curls', sets: 3, reps: '10-12', restSeconds: 60 },
        ],
      },
      {
        name: 'Legs 1',
        exercises: [
          { name: 'Barbell Squat', sets: 4, reps: '8-10', restSeconds: 180 },
          { name: 'Romanian Deadlift', sets: 3, reps: '10', restSeconds: 120 },
          { name: 'Leg Press', sets: 3, reps: '12', restSeconds: 90 },
          { name: 'Walking Lunges', sets: 3, reps: '12 each leg', restSeconds: 90 },
          { name: 'Leg Curls', sets: 3, reps: '10-12', restSeconds: 60 },
          { name: 'Calf Raises', sets: 4, reps: '15', restSeconds: 60 },
        ],
      },
      {
        name: 'Push 2',
        exercises: [
          { name: 'Incline Bench Press', sets: 4, reps: '8-10', restSeconds: 180 },
          { name: 'Flat Dumbbell Press', sets: 3, reps: '10-12', restSeconds: 120 },
          { name: 'Dumbbell Shoulder Press', sets: 3, reps: '10-12', restSeconds: 120 },
          { name: 'Dips', sets: 3, reps: '10-15', restSeconds: 90 },
          { name: 'Upright Rows', sets: 3, reps: '12-15', restSeconds: 60 },
          { name: 'Overhead Tricep Extension', sets: 3, reps: '12-15', restSeconds: 60 },
        ],
      },
      {
        name: 'Pull 2',
        exercises: [
          { name: 'Rack Pulls', sets: 4, reps: '8-10', restSeconds: 180 },
          { name: 'Chin-ups', sets: 4, reps: '8-12', restSeconds: 120 },
          { name: 'Cable Rows', sets: 3, reps: '10-12', restSeconds: 90 },
          { name: 'T-Bar Rows', sets: 3, reps: '10-12', restSeconds: 90 },
          { name: 'Hammer Curls', sets: 3, reps: '10-12', restSeconds: 60 },
          { name: 'Preacher Curls', sets: 3, reps: '10-12', restSeconds: 60 },
        ],
      },
      {
        name: 'Legs 2',
        exercises: [
          { name: 'Front Squats', sets: 4, reps: '8-10', restSeconds: 180 },
          { name: 'Leg Extensions', sets: 3, reps: '12-15', restSeconds: 90 },
          { name: 'Hack Squats', sets: 3, reps: '10-12', restSeconds: 120 },
          { name: 'Bulgarian Split Squats', sets: 3, reps: '10 each leg', restSeconds: 90 },
          { name: 'Seated Leg Curls', sets: 3, reps: '10-12', restSeconds: 60 },
          { name: 'Seated Calf Raises', sets: 4, reps: '15', restSeconds: 60 },
        ],
      },
    ],
  },
  {
    id: 'bro_split',
    name: 'Bro Split',
    description: 'Classic bodybuilder split - one muscle group per day',
    goal: 'muscle_gain',
    split: 'ppl',
    days: [
      {
        name: 'Chest Day',
        exercises: [
          { name: 'Bench Press', sets: 4, reps: '8-10', restSeconds: 180 },
          { name: 'Incline Dumbbell Press', sets: 3, reps: '10', restSeconds: 120 },
          { name: 'Cable Flyes', sets: 3, reps: '12', restSeconds: 90 },
          { name: 'Dips', sets: 3, reps: '10', restSeconds: 90 },
          { name: 'Push-ups', sets: 3, reps: 'to failure', restSeconds: 60 },
        ],
      },
      {
        name: 'Back Day',
        exercises: [
          { name: 'Deadlift', sets: 4, reps: '6-8', restSeconds: 180 },
          { name: 'Pull-ups', sets: 3, reps: 'to failure', restSeconds: 120 },
          { name: 'Barbell Rows', sets: 3, reps: '10', restSeconds: 120 },
          { name: 'Lat Pulldown', sets: 3, reps: '12', restSeconds: 90 },
          { name: 'Face Pulls', sets: 3, reps: '15', restSeconds: 60 },
        ],
      },
      {
        name: 'Shoulders Day',
        exercises: [
          { name: 'Overhead Press', sets: 4, reps: '8', restSeconds: 180 },
          { name: 'Lateral Raises', sets: 3, reps: '15', restSeconds: 60 },
          { name: 'Front Raises', sets: 3, reps: '12', restSeconds: 60 },
          { name: 'Rear Delt Flyes', sets: 3, reps: '15', restSeconds: 60 },
          { name: 'Shrugs', sets: 3, reps: '12', restSeconds: 60 },
        ],
      },
      {
        name: 'Legs Day',
        exercises: [
          { name: 'Barbell Squat', sets: 4, reps: '8-10', restSeconds: 180 },
          { name: 'Romanian Deadlift', sets: 3, reps: '10', restSeconds: 120 },
          { name: 'Leg Press', sets: 3, reps: '12', restSeconds: 90 },
          { name: 'Walking Lunges', sets: 3, reps: '12 each leg', restSeconds: 90 },
          { name: 'Calf Raises', sets: 4, reps: '15', restSeconds: 60 },
        ],
      },
      {
        name: 'Arms Day',
        exercises: [
          { name: 'Barbell Curls', sets: 3, reps: '10', restSeconds: 60 },
          { name: 'Tricep Pushdowns', sets: 3, reps: '12', restSeconds: 60 },
          { name: 'Hammer Curls', sets: 3, reps: '10', restSeconds: 60 },
          { name: 'Skull Crushers', sets: 3, reps: '10', restSeconds: 60 },
          { name: 'Close-Grip Bench Press', sets: 3, reps: '8', restSeconds: 90 },
        ],
      },
      {
        name: 'Rest/Cardio',
        exercises: [],
      },
    ],
  },
];

export const BOXING_TECHNIQUES: TechniqueItem[] = [
  { name: 'Jab' },
  { name: 'Cross' },
  { name: 'Hook' },
  { name: 'Uppercut' },
  { name: 'Footwork Drills' },
  { name: 'Slip/Duck' },
  { name: 'Combinations' },
];

export const WRESTLING_TECHNIQUES: TechniqueItem[] = [
  { name: 'Sprawl' },
  { name: 'Single Leg Takedown' },
  { name: 'Double Leg Takedown' },
  { name: 'Stand-up Escape' },
  { name: 'Sit-out' },
  { name: 'Cradle' },
];

export const MARTIAL_ARTS_TECHNIQUES: TechniqueItem[] = [
  { name: 'Front Kick' },
  { name: 'Roundhouse Kick' },
  { name: 'Basic Combinations' },
  { name: 'Blocking Drills' },
  { name: 'Ground Escapes' },
];

export const MOBILITY_ROUTINES: MobilityRoutine[] = [
  {
    id: 'shoulders',
    name: 'Shoulder Mobility',
    focus: 'shoulders',
    stretches: [
      { name: 'Shoulder Dislocations (stick)', duration: '2x 30s' },
      { name: 'Wall Slides', duration: '3x 15 reps' },
      { name: 'Cross-body Stretch', duration: '30s each side' },
      { name: 'Sleeper Stretch', duration: '30s each side' },
      { name: 'Pec Minor Wall Stretch', duration: '30s each side' },
    ],
  },
  {
    id: 'hips',
    name: 'Hip Mobility',
    focus: 'hips',
    stretches: [
      { name: 'Hip 90/90', duration: '30s each side' },
      { name: 'Pigeon Pose', duration: '60s each side' },
      { name: 'Butterfly Stretch', duration: '60s' },
      { name: 'Hip Flexor Lunge', duration: '30s each side' },
      { name: 'Frog Stretch', duration: '60s' },
    ],
  },
  {
    id: 'spine',
    name: 'Spine Mobility',
    focus: 'spine',
    stretches: [
      { name: 'Cat-Cow', duration: '2x 15 reps' },
      { name: 'Thread the Needle', duration: '30s each side' },
      { name: 'Childs Pose', duration: '60s' },
      { name: 'Thoracic Rotations', duration: '10 each side' },
      { name: 'Cobra Stretch', duration: '30s' },
    ],
  },
  {
    id: 'full_body',
    name: 'Full Body Routine',
    focus: 'full_body',
    stretches: [
      { name: 'Neck Rolls', duration: '10 each direction' },
      { name: 'Arm Circles', duration: '15 each direction' },
      { name: 'Worlds Greatest Stretch', duration: '5 each side' },
      { name: 'Hip Circles', duration: '10 each direction' },
      { name: 'Standing Toe Touch', duration: '30s' },
      { name: 'Wrist Mobility', duration: '20 each direction' },
      { name: 'Ankle Rotations', duration: '15 each foot' },
    ],
  },
];
