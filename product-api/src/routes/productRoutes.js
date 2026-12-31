import express from 'express';
import * as controller from '../controllers/productController.js';
import { productRules, validate } from '../middlewares/validation.js';
import { authorize } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', controller.getAll);
router.get('/search', controller.search);   // avant /:id
router.get('/:id', controller.getOne);
router.post('/', authorize('ADMIN'), productRules, validate, controller.create);
router.put('/:id', authorize('ADMIN'), productRules, validate, controller.update);
router.delete('/:id', authorize('ADMIN'), controller.remove);

export default router;