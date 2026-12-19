import {
  CreateExerciseDTO,
  Exercise,
  ExerciseEquipment,
  ExerciseFilters,
  ExerciseMetricType,
  ExerciseMovementCategory,
  MuscleGroup,
  UpdateExerciseDTO,
  VALID_CATEGORIES,
  VALID_EQUIPMENT,
  VALID_METRIC_TYPES,
  VALID_MUSCLE_GROUPS,
} from './exercise.entity.js';
import { ExerciseRepository } from './exercise.repository.js';

export class ExerciseValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ExerciseValidationError';
  }
}

export class ExerciseNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ExerciseNotFoundError';
  }
}

export class ExerciseForbiddenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ExerciseForbiddenError';
  }
}

const VALID_MUSCLE_SET = new Set<string>(VALID_MUSCLE_GROUPS);
const VALID_EQUIPMENT_SET = new Set<string>(VALID_EQUIPMENT);
const VALID_METRIC_SET = new Set<string>(VALID_METRIC_TYPES);
const VALID_CATEGORY_SET = new Set<string>(VALID_CATEGORIES);

function normalizeSecondaryMuscles(
  raw: unknown,
  primaryMuscle: MuscleGroup
): MuscleGroup[] {
  if (raw === undefined || raw === null) {
    return [];
  }
  if (!Array.isArray(raw)) {
    throw new ExerciseValidationError(
      'Los músculos secundarios deben enviarse como una lista.'
    );
  }

  const seen = new Set<MuscleGroup>();
  for (const item of raw) {
    const key = String(item).trim();
    if (!VALID_MUSCLE_SET.has(key)) {
      throw new ExerciseValidationError(
        `Grupo muscular secundario inválido: "${key}".`
      );
    }
    const muscle = key as MuscleGroup;
    if (muscle !== primaryMuscle) {
      seen.add(muscle);
    }
  }
  return Array.from(seen);
}

function validateInstructions(raw: unknown): string | null {
  if (raw === undefined || raw === null) return null;
  const trimmed = String(raw).trim();
  if (!trimmed) return null;
  if (trimmed.length > 600) {
    throw new ExerciseValidationError(
      'Las instrucciones no pueden superar los 600 caracteres.'
    );
  }
  return trimmed;
}

export class ListExercisesUseCase {
  constructor(private readonly exerciseRepository: ExerciseRepository) {}

  async execute(filters: ExerciseFilters): Promise<Exercise[]> {
    const clean: ExerciseFilters = {
      onlyCustom: Boolean(filters.onlyCustom),
      viewerUserId: filters.viewerUserId,
    };

    if (filters.search && filters.search.trim()) {
      clean.search = filters.search.trim();
    }

    if (filters.muscle) {
      if (!VALID_MUSCLE_SET.has(filters.muscle)) {
        throw new ExerciseValidationError(
          `Grupo muscular inválido: "${filters.muscle}".`
        );
      }
      clean.muscle = filters.muscle;
    }

    if (filters.equipment) {
      if (!VALID_EQUIPMENT_SET.has(filters.equipment)) {
        throw new ExerciseValidationError(
          `Equipamiento inválido: "${filters.equipment}".`
        );
      }
      clean.equipment = filters.equipment;
    }

    if (filters.category) {
      if (!VALID_CATEGORY_SET.has(filters.category)) {
        throw new ExerciseValidationError(
          `Categoría inválida: "${filters.category}".`
        );
      }
      clean.category = filters.category;
    }

    return this.exerciseRepository.findAll(clean);
  }
}

export class GetExerciseByIdUseCase {
  constructor(private readonly exerciseRepository: ExerciseRepository) {}

  async execute(id: string, viewerUserId?: string): Promise<Exercise> {
    if (!id || !id.trim()) {
      throw new ExerciseValidationError('El ID del ejercicio es obligatorio.');
    }

    const exercise = await this.exerciseRepository.findById(id.trim());
    if (!exercise) {
      throw new ExerciseNotFoundError('Ejercicio no encontrado.');
    }

    if (exercise.isCustom && exercise.createdByUserId !== viewerUserId) {
      throw new ExerciseNotFoundError('Ejercicio no encontrado.');
    }

    return exercise;
  }
}

export class CreateCustomExerciseUseCase {
  constructor(private readonly exerciseRepository: ExerciseRepository) {}

  async execute(
    userId: string,
    input: Partial<CreateExerciseDTO>
  ): Promise<Exercise> {
    if (!userId) {
      throw new ExerciseForbiddenError('Debes iniciar sesión para crear ejercicios.');
    }

    const name = typeof input.name === 'string' ? input.name.trim() : '';
    if (name.length < 2 || name.length > 120) {
      throw new ExerciseValidationError(
        'El nombre del ejercicio debe tener entre 2 y 120 caracteres.'
      );
    }

    const primaryMuscleRaw = String(input.primaryMuscle ?? '').trim();
    if (!VALID_MUSCLE_SET.has(primaryMuscleRaw)) {
      throw new ExerciseValidationError(
        'Selecciona un músculo principal válido.'
      );
    }
    const primaryMuscle = primaryMuscleRaw as MuscleGroup;

    const secondaryMuscles = normalizeSecondaryMuscles(
      input.secondaryMuscles,
      primaryMuscle
    );

    const equipmentRaw = String(input.equipment ?? '').trim();
    if (!VALID_EQUIPMENT_SET.has(equipmentRaw)) {
      throw new ExerciseValidationError('Selecciona un equipamiento válido.');
    }

    const categoryRaw = String(input.category ?? '').trim();
    if (!VALID_CATEGORY_SET.has(categoryRaw)) {
      throw new ExerciseValidationError('Selecciona una categoría válida.');
    }

    const metricRaw = input.metricType
      ? String(input.metricType).trim()
      : 'weight_reps';
    if (!VALID_METRIC_SET.has(metricRaw)) {
      throw new ExerciseValidationError('Selecciona un tipo de medición válido.');
    }

    const instructions = validateInstructions(input.instructions);

    return this.exerciseRepository.create({
      userId,
      name,
      primaryMuscle,
      secondaryMuscles,
      equipment: equipmentRaw as ExerciseEquipment,
      category: categoryRaw as ExerciseMovementCategory,
      metricType: metricRaw as ExerciseMetricType,
      instructions,
    });
  }
}

export class UpdateCustomExerciseUseCase {
  constructor(private readonly exerciseRepository: ExerciseRepository) {}

  async execute(
    id: string,
    userId: string,
    input: Partial<UpdateExerciseDTO>
  ): Promise<Exercise> {
    const existing = await this.exerciseRepository.findById(id);
    if (!existing) {
      throw new ExerciseNotFoundError('Ejercicio no encontrado.');
    }

    if (!existing.isCustom || existing.createdByUserId !== userId) {
      throw new ExerciseForbiddenError(
        'Solo puedes editar tus propios ejercicios personalizados.'
      );
    }

    const patch: UpdateExerciseDTO = {};

    if (input.name !== undefined) {
      const name = String(input.name).trim();
      if (name.length < 2 || name.length > 120) {
        throw new ExerciseValidationError(
          'El nombre del ejercicio debe tener entre 2 y 120 caracteres.'
        );
      }
      patch.name = name;
    }

    const effectivePrimary =
      input.primaryMuscle !== undefined
        ? (String(input.primaryMuscle).trim() as MuscleGroup)
        : existing.primaryMuscle;

    if (input.primaryMuscle !== undefined) {
      if (!VALID_MUSCLE_SET.has(effectivePrimary)) {
        throw new ExerciseValidationError(
          'Selecciona un músculo principal válido.'
        );
      }
      patch.primaryMuscle = effectivePrimary;
    }

    if (input.secondaryMuscles !== undefined) {
      patch.secondaryMuscles = normalizeSecondaryMuscles(
        input.secondaryMuscles,
        effectivePrimary
      );
    } else if (input.primaryMuscle !== undefined) {
      patch.secondaryMuscles = existing.secondaryMuscles.filter(
        (m) => m !== effectivePrimary
      );
    }

    if (input.equipment !== undefined) {
      const eq = String(input.equipment).trim();
      if (!VALID_EQUIPMENT_SET.has(eq)) {
        throw new ExerciseValidationError('Selecciona un equipamiento válido.');
      }
      patch.equipment = eq as ExerciseEquipment;
    }

    if (input.category !== undefined) {
      const cat = String(input.category).trim();
      if (!VALID_CATEGORY_SET.has(cat)) {
        throw new ExerciseValidationError('Selecciona una categoría válida.');
      }
      patch.category = cat as ExerciseMovementCategory;
    }

    if (input.metricType !== undefined) {
      const metric = String(input.metricType).trim();
      if (!VALID_METRIC_SET.has(metric)) {
        throw new ExerciseValidationError(
          'Selecciona un tipo de medición válido.'
        );
      }
      patch.metricType = metric as ExerciseMetricType;
    }

    if (input.instructions !== undefined) {
      patch.instructions = validateInstructions(input.instructions);
    }

    const updated = await this.exerciseRepository.update(id, patch);
    if (!updated) {
      throw new ExerciseNotFoundError('Ejercicio no encontrado.');
    }
    return updated;
  }
}

export class DeleteCustomExerciseUseCase {
  constructor(private readonly exerciseRepository: ExerciseRepository) {}

  async execute(id: string, userId: string): Promise<void> {
    const existing = await this.exerciseRepository.findById(id);
    if (!existing) {
      throw new ExerciseNotFoundError('Ejercicio no encontrado.');
    }

    if (!existing.isCustom || existing.createdByUserId !== userId) {
      throw new ExerciseForbiddenError(
        'Solo puedes eliminar tus propios ejercicios personalizados.'
      );
    }

    await this.exerciseRepository.delete(id);
  }
}

