import './config/env.js';
import express from 'express';
import routes from './routes/index.js';
import { sitemap } from './controllers/sitemapController.js';
import { cors } from './middleware/cors.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();
app.set('trust proxy', 'loopback');
app.use(cors);
app.use(express.json({ limit: '32kb' }));

app.get('/', (req, res) => res.json({ service: 'Shivakar Architects API', status: 'ok' }));
app.get('/sitemap.xml', sitemap);
app.use('/api', routes);
app.use(notFound);
app.use(errorHandler);

export default app;
