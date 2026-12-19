export const VALID_MUSCLE_GROUPS = [
  'pecho',
  'hombros',
  'triceps',
  'biceps',
  'dorsales',
  'trapecio',
  'abdomen',
  'cuadriceps',
  'isquios',
  'gluteos',
  'gemelos',
  'lumbares',
  'antebrazos',
  'oblicuos',
] as const;

export type MuscleGroup = (typeof VALID_MUSCLE_GROUPS)[number];

export const VALID_EQUIPMENT = [
  'barbell',
  'dumbbell',
  'machine',
  'cable',
  'bodyweight',
  'kettlebell',
  'band',
  'other',
] as const;

export type ExerciseEquipment = (typeof VALID_EQUIPMENT)[number];

export const VALID_METRIC_TYPES = [
  'weight_reps',
  'bodyweight_reps',
  'duration',
  'distance_duration',
] as const;

export type ExerciseMetricType = (typeof VALID_METRIC_TYPES)[number];

export const VALID_CATEGORIES = [
  'push',
  'pull',
  'legs',
  'core',
  'cardio',
] as const;

export type ExerciseMovementCategory = (typeof VALID_CATEGORIES)[number];

export interface Exercise {
  id: string;
  name: string;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: ExerciseEquipment;
  metricType: ExerciseMetricType;
  category: ExerciseMovementCategory;
  instructions: string | null;
  isCustom: boolean;
  createdByUserId: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ExerciseFilters {
  search?: string;
  muscle?: MuscleGroup;
  equipment?: ExerciseEquipment;
  category?: ExerciseMovementCategory;
  onlyCustom?: boolean;
  viewerUserId?: string;
}

export interface CreateExerciseDTO {
  name: string;
  primaryMuscle: MuscleGroup;
  secondaryMuscles?: MuscleGroup[];
  equipment: ExerciseEquipment;
  metricType?: ExerciseMetricType;
  category: ExerciseMovementCategory;
  instructions?: string | null;
}

export interface UpdateExerciseDTO {
  name?: string;
  primaryMuscle?: MuscleGroup;
  secondaryMuscles?: MuscleGroup[];
  equipment?: ExerciseEquipment;
  metricType?: ExerciseMetricType;
  category?: ExerciseMovementCategory;
  instructions?: string | null;
}

