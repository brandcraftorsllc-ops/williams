// Local API for `npm run dev`, and a complete production server (`npm run build && npm start`).
import path from 'node:path';
import compression from 'compression';
import express from 'express';
import { handleContact } from './contact.js';

const dist = path.resolve(import.meta.dirname, '../dist');
const app = express();
app.disable('x-powered-by');
app.use(compression());

app.post('/api/contact', express.json({ limit: '32kb' }), async (req, res) => {
  const { status, body } = await handleContact(req.body, req.ip);
  res.status(status).json(body);
});
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));
app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
app.use('/fonts', express.static(path.join(dist, 'fonts'), { immutable: true, maxAge: '1y' }));
app.use(express.static(dist, { extensions: ['html'], redirect: false }));
app.use((req, res) => res.status(404).sendFile(path.join(dist, '404.html')));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => res.status(err.status || 500).json({ error: 'Invalid request.' }));

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
