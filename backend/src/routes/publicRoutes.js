import { Router } from 'express';
import { health, getProjects, getProject, getNews } from '../controllers/catalogController.js';
import { contact, subscribe } from '../controllers/contactController.js';
import { rateLimit } from '../middleware/rateLimit.js';

const router = Router();

router.get('/health', health);
router.get('/projects', getProjects);
router.get('/projects/:id', getProject);
router.get('/news', getNews);
router.post('/contact', rateLimit(8, 3600_000), contact);
router.post('/subscribe', rateLimit(10, 3600_000), subscribe);

export default router;
