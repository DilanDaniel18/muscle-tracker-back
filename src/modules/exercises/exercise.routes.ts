import { Router } from 'express';
import {
  authMiddleware,
  exerciseController,
  optionalAuthMiddleware,
} from './exercise.dependencies.js';

export const exerciseRouter = Router();

exerciseRouter.get('/', optionalAuthMiddleware, (req, res) =>
  exerciseController.list(req, res)
);
exerciseRouter.get('/:id', optionalAuthMiddleware, (req, res) =>
  exerciseController.getById(req, res)
);
exerciseRouter.post('/', authMiddleware, (req, res) =>
  exerciseController.create(req, res)
);
exerciseRouter.put('/:id', authMiddleware, (req, res) =>
  exerciseController.update(req, res)
);
exerciseRouter.delete('/:id', authMiddleware, (req, res) =>
  exerciseController.delete(req, res)
);

