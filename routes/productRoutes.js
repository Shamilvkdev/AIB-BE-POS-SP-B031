import { Router } from 'express';
import { addProduct, searchProduct, manageStock } from '../controllers/productController.js';

const router = Router();

router.post('/addProduct', addProduct);
router.get('/searchProduct', searchProduct);
router.post('/manageStock', manageStock);

export default router;
