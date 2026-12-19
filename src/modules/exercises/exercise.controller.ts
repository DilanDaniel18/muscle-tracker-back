import { Request, Response } from 'express';
import {
  CreateCustomExerciseUseCase,
  DeleteCustomExerciseUseCase,
  ExerciseForbiddenError,
  ExerciseNotFoundError,
  ExerciseValidationError,
  GetExerciseByIdUseCase,
  ListExercisesUseCase,
  UpdateCustomExerciseUseCase,
} from './exercise.usecase.js';
import {
  ExerciseEquipment,
  ExerciseMovementCategory,
  MuscleGroup,
} from './exercise.entity.js';

function getStringQuery(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
  return undefined;
}

export class ExerciseController {
  constructor(
    private readonly listExercisesUseCase: ListExercisesUseCase,
    private readonly getExerciseByIdUseCase: GetExerciseByIdUseCase,
    private readonly createCustomExerciseUseCase: CreateCustomExerciseUseCase,
    private readonly updateCustomExerciseUseCase: UpdateCustomExerciseUseCase,
    private readonly deleteCustomExerciseUseCase: DeleteCustomExerciseUseCase
  ) {}

  private handleError(res: Response, error: unknown, fallback: string): void {
    if (error instanceof ExerciseValidationError) {
      res.status(400).json({
        status: 'error',
        code: 'VALIDATION_ERROR',
        message: error.message,
      });
      return;
    }

    if (error instanceof ExerciseNotFoundError) {
      res.status(404).json({
        status: 'error',
        code: 'EXERCISE_NOT_FOUND',
        message: error.message,
      });
      return;
    }

    if (error instanceof ExerciseForbiddenError) {
      res.status(403).json({
        status: 'error',
        code: 'FORBIDDEN',
        message: error.message,
      });
      return;
    }

    console.error(fallback, error);
    res.status(500).json({
      status: 'error',
      code: 'INTERNAL_SERVER_ERROR',
      message: (error as Error).message || fallback,
    });
  }

  async list(req: Request, res: Response): Promise<void> {
    try {
      const onlyCustomParam = getStringQuery(req.query.onlyCustom);
      const exercises = await this.listExercisesUseCase.execute({
        search: getStringQuery(req.query.search),
        muscle: getStringQuery(req.query.muscle) as MuscleGroup | undefined,
        equipment: getStringQuery(req.query.equipment) as
          | ExerciseEquipment
          | undefined,
        category: getStringQuery(req.query.category) as
          | ExerciseMovementCategory
          | undefined,
        onlyCustom: onlyCustomParam === 'true' || onlyCustomParam === '1',
        viewerUserId: req.session?.sub,
      });

      res.status(200).json({
        status: 'success',
        message: 'Ejercicios obtenidos exitosamente',
        data: exercises,
      });
    } catch (error) {
      this.handleError(res, error, 'Error al listar los ejercicios.');
    }
  }

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const exercise = await this.getExerciseByIdUseCase.execute(
        id,
        req.session?.sub
      );

      res.status(200).json({
        status: 'success',
        message: 'Ejercicio obtenido exitosamente',
        data: exercise,
      });
    } catch (error) {
      this.handleError(res, error, 'Error al obtener el ejercicio.');
    }
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.session?.sub;
      if (!userId) {
        res.status(401).json({
          status: 'error',
          code: 'UNAUTHORIZED',
          message: 'Debes iniciar sesión para crear ejercicios.',
        });
        return;
      }

      const created = await this.createCustomExerciseUseCase.execute(
        userId,
        req.body || {}
      );

      res.status(201).json({
        status: 'success',
        message: 'Ejercicio personalizado creado exitosamente',
        data: created,
      });
    } catch (error) {
      this.handleError(res, error, 'Error al crear el ejercicio.');
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.session?.sub;
      if (!userId) {
        res.status(401).json({
          status: 'error',
          code: 'UNAUTHORIZED',
          message: 'Debes iniciar sesión para editar ejercicios.',
        });
        return;
      }

      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      const updated = await this.updateCustomExerciseUseCase.execute(
        id,
        userId,
        req.body || {}
      );

      res.status(200).json({
        status: 'success',
        message: 'Ejercicio actualizado exitosamente',
        data: updated,
      });
    } catch (error) {
      this.handleError(res, error, 'Error al actualizar el ejercicio.');
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.session?.sub;
      if (!userId) {
        res.status(401).json({
          status: 'error',
          code: 'UNAUTHORIZED',
          message: 'Debes iniciar sesión para eliminar ejercicios.',
        });
        return;
      }

      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
      await this.deleteCustomExerciseUseCase.execute(id, userId);

      res.status(200).json({
        status: 'success',
        message: 'Ejercicio eliminado exitosamente',
      });
    } catch (error) {
      this.handleError(res, error, 'Error al eliminar el ejercicio.');
    }
  }
}

