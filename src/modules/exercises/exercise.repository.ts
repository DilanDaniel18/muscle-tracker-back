import {
  CreateExerciseDTO,
  Exercise,
  ExerciseFilters,
  UpdateExerciseDTO,
} from './exercise.entity.js';

export interface ExerciseRepository {
  findAll(filters: ExerciseFilters): Promise<Exercise[]>;
  findById(id: string): Promise<Exercise | null>;
  create(data: CreateExerciseDTO & { userId: string }): Promise<Exercise>;
  update(id: string, data: UpdateExerciseDTO): Promise<Exercise | null>;
  delete(id: string): Promise<boolean>;
}

