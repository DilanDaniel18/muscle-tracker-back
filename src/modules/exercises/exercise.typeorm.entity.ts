import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import {
  ExerciseEquipment,
  ExerciseMetricType,
  ExerciseMovementCategory,
  MuscleGroup,
} from './exercise.entity.js';

@Entity({ name: 'ExercisesMT' })
export class ExerciseEntity {
  @PrimaryColumn({ type: 'varchar', length: 36 })
  id!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ name: 'primaryMuscle', type: 'varchar', length: 32 })
  primaryMuscle!: MuscleGroup;

  @Column({ name: 'secondaryMuscles', type: 'json' })
  secondaryMuscles!: MuscleGroup[];

  @Column({ type: 'varchar', length: 32 })
  equipment!: ExerciseEquipment;

  @Column({
    name: 'metricType',
    type: 'varchar',
    length: 32,
    default: 'weight_reps',
  })
  metricType!: ExerciseMetricType;

  @Column({ type: 'varchar', length: 32 })
  category!: ExerciseMovementCategory;

  @Column({ type: 'text', nullable: true })
  instructions!: string | null;

  @Column({ name: 'isCustom', type: 'boolean', default: false })
  isCustom!: boolean;

  @Column({ name: 'createdByUserId', type: 'varchar', length: 36, nullable: true })
  createdByUserId!: string | null;

  @CreateDateColumn({ name: 'createdAt', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updatedAt', type: 'datetime' })
  updatedAt!: Date;
}

