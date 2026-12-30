import express from 'express';
import * as controller from '../controllers/categoryController.js';
import { categoryRules, validate } from '../middlewares/validation.js';

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', categoryRules, validate, controller.create);
router.put('/:id', categoryRules, validate, controller.update);
router.delete('/:id', controller.remove);

export default router;