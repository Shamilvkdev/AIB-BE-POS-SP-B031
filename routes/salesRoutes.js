import { Router } from 'express';
import { createInvoice } from '../controllers/salesController.js';
const router = Router();

router.post('/createInvoice', createInvoice);

export default router;
