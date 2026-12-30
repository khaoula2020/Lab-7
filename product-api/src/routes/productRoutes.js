import express from 'express';
import * as controller from '../controllers/productController.js';
import { productRules, validate } from '../middlewares/validation.js';

const router = express.Router();

router.get('/', controller.getAll);
router.get('/search', controller.search);   // avant /:id
router.get('/:id', controller.getOne);
router.post('/', productRules, validate, controller.create);
router.put('/:id', productRules, validate, controller.update);
router.delete('/:id', controller.remove);

export default router;