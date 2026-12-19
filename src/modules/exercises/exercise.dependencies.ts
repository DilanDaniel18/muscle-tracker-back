import { TypeormExerciseRepository } from './typeorm.exercise.repository.js';
import {
  CreateCustomExerciseUseCase,
  DeleteCustomExerciseUseCase,
  GetExerciseByIdUseCase,
  ListExercisesUseCase,
  UpdateCustomExerciseUseCase,
} from './exercise.usecase.js';
import { ExerciseController } from './exercise.controller.js';
import {
  authMiddleware,
  optionalAuthMiddleware,
} from '../users/user.dependencies.js';

const exerciseRepository = new TypeormExerciseRepository();

export const listExercisesUseCase = new ListExercisesUseCase(exerciseRepository);
export const getExerciseByIdUseCase = new GetExerciseByIdUseCase(
  exerciseRepository
);
export const createCustomExerciseUseCase = new CreateCustomExerciseUseCase(
  exerciseRepository
);
export const updateCustomExerciseUseCase = new UpdateCustomExerciseUseCase(
  exerciseRepository
);
export const deleteCustomExerciseUseCase = new DeleteCustomExerciseUseCase(
  exerciseRepository
);

export const exerciseController = new ExerciseController(
  listExercisesUseCase,
  getExerciseByIdUseCase,
  createCustomExerciseUseCase,
  updateCustomExerciseUseCase,
  deleteCustomExerciseUseCase
);

export { authMiddleware, optionalAuthMiddleware };

