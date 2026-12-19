import { Repository } from 'typeorm';
import { randomUUID } from 'node:crypto';
import { AppDataSource } from '../../config/database.js';
import { ExerciseEntity } from './exercise.typeorm.entity.js';
import {
  CreateExerciseDTO,
  Exercise,
  ExerciseFilters,
  MuscleGroup,
  UpdateExerciseDTO,
  VALID_MUSCLE_GROUPS,
} from './exercise.entity.js';
import { ExerciseRepository } from './exercise.repository.js';

const MUSCLE_SET = new Set<string>(VALID_MUSCLE_GROUPS);

export class TypeormExerciseRepository implements ExerciseRepository {
  private get repository(): Repository<ExerciseEntity> {
    return AppDataSource.getRepository(ExerciseEntity);
  }

  private parseSecondaryMuscles(raw: unknown): MuscleGroup[] {
    let arr: unknown[] = [];
    if (Array.isArray(raw)) {
      arr = raw;
    } else if (typeof raw === 'string') {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          arr = parsed;
        }
      } catch {
        return [];
      }
    }

    return arr
      .map((item) => String(item))
      .filter((item): item is MuscleGroup => MUSCLE_SET.has(item));
  }

  private mapEntityToDomain(entity: ExerciseEntity): Exercise {
    return {
      id: entity.id,
      name: entity.name,
      primaryMuscle: entity.primaryMuscle,
      secondaryMuscles: this.parseSecondaryMuscles(entity.secondaryMuscles),
      equipment: entity.equipment,
      metricType: entity.metricType,
      category: entity.category,
      instructions: entity.instructions ?? null,
      isCustom: Boolean(entity.isCustom),
      createdByUserId: entity.createdByUserId ?? null,
      createdAt: entity.createdAt
        ? new Date(entity.createdAt).toISOString()
        : undefined,
      updatedAt: entity.updatedAt
        ? new Date(entity.updatedAt).toISOString()
        : undefined,
    };
  }

  async findAll(filters: ExerciseFilters): Promise<Exercise[]> {
    const qb = this.repository.createQueryBuilder('ex');

    if (filters.onlyCustom) {
      if (!filters.viewerUserId) {
        return [];
      }
      qb.andWhere('ex.isCustom = :isCustom AND ex.createdByUserId = :viewerId', {
        isCustom: true,
        viewerId: filters.viewerUserId,
      });
    } else if (filters.viewerUserId) {
      qb.andWhere(
        '(ex.isCustom = :isDefault OR (ex.isCustom = :isCustom AND ex.createdByUserId = :viewerId))',
        {
          isDefault: false,
          isCustom: true,
          viewerId: filters.viewerUserId,
        }
      );
    } else {
      qb.andWhere('ex.isCustom = :isDefault', { isDefault: false });
    }

    if (filters.muscle) {
      qb.andWhere(
        '(ex.primaryMuscle = :muscle OR JSON_CONTAINS(ex.secondaryMuscles, JSON_QUOTE(:muscle)))',
        { muscle: filters.muscle }
      );
    }

    if (filters.equipment) {
      qb.andWhere('ex.equipment = :equipment', {
        equipment: filters.equipment,
      });
    }

    if (filters.category) {
      qb.andWhere('ex.category = :category', { category: filters.category });
    }

    if (filters.search) {
      qb.andWhere('LOWER(ex.name) LIKE :search', {
        search: `%${filters.search.toLowerCase()}%`,
      });
    }

    qb.orderBy('ex.name', 'ASC');

    const rows = await qb.getMany();
    return rows.map((row) => this.mapEntityToDomain(row));
  }

  async findById(id: string): Promise<Exercise | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.mapEntityToDomain(entity) : null;
  }

  async create(data: CreateExerciseDTO & { userId: string }): Promise<Exercise> {
    const entity = this.repository.create({
      id: randomUUID(),
      name: data.name,
      primaryMuscle: data.primaryMuscle,
      secondaryMuscles: data.secondaryMuscles ?? [],
      equipment: data.equipment,
      metricType: data.metricType ?? 'weight_reps',
      category: data.category,
      instructions: data.instructions ?? null,
      isCustom: true,
      createdByUserId: data.userId,
    });

    const saved = await this.repository.save(entity);
    return this.mapEntityToDomain(saved);
  }

  async update(id: string, data: UpdateExerciseDTO): Promise<Exercise | null> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) {
      return null;
    }

    if (data.name !== undefined) entity.name = data.name;
    if (data.primaryMuscle !== undefined) {
      entity.primaryMuscle = data.primaryMuscle;
    }
    if (data.secondaryMuscles !== undefined) {
      entity.secondaryMuscles = data.secondaryMuscles;
    }
    if (data.equipment !== undefined) entity.equipment = data.equipment;
    if (data.metricType !== undefined) entity.metricType = data.metricType;
    if (data.category !== undefined) entity.category = data.category;
    if (data.instructions !== undefined) {
      entity.instructions = data.instructions;
    }

    const updated = await this.repository.save(entity);
    return this.mapEntityToDomain(updated);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.delete({ id });
    return Boolean(result.affected && result.affected > 0);
  }
}

