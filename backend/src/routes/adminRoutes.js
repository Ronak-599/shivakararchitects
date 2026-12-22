import { Router } from 'express';
import { me, login, logout } from '../controllers/authController.js';
import * as c from '../controllers/leadController.js';
import { requireAdmin } from '../middleware/auth.js';
import { rateLimit } from '../middleware/rateLimit.js';

const router = Router();

router.get('/me', me);
router.post('/login', rateLimit(10, 15 * 60_000), login);
router.post('/logout', logout);

router.use(requireAdmin);

router.get('/overview', c.overview);
router.get('/leads', c.listLeads);
router.get('/leads.csv', c.exportCsv);
router.post('/leads', c.createLead);
router.patch('/leads/:id', c.updateLead);
router.post('/leads/:id/notes', c.addNote);
router.post('/leads/:id/resend', c.resendMail);
router.delete('/leads/:id', c.deleteLead);
router.get('/subscribers', c.listSubscribers);
router.delete('/subscribers/:id', c.deleteSubscriber);

export default router;
