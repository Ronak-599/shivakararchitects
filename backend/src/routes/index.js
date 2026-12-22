import { Router } from 'express';
import publicRoutes from './publicRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();
router.use('/admin', adminRoutes);
router.use('/', publicRoutes);

export default router;
