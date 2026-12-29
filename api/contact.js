import { handleContact } from '../server/contact.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).setHeader('Allow', 'POST').json({ error: 'Method not allowed.' });
  const ip = String(req.headers['x-forwarded-for'] ?? '').split(',')[0] || 'unknown';
  const { status, body } = await handleContact(req.body, ip);
  res.status(status).json(body);
}
