import type { VercelRequest, VercelResponse } from '@vercel/node';
import { requireAdmin } from './_lib/auth.js';
import { getSql, isDbConfigured } from './_lib/db.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'POST') {
    const body = (req.body ?? {}) as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
      language?: string;
      company?: string;
    };

    // Silent honeypot protection for bots
    if (typeof body.company === 'string' && body.company.trim().length > 0) {
      return res.status(200).json({ ok: true, mode: 'accepted' });
    }

    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const subject = (body.subject ?? '').trim();
    const message = (body.message ?? '').trim();
    const language = body.language === 'id' ? 'id' : 'en';

    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ error: 'Name must be between 2 and 120 characters.' });
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (subject.length > 200) {
      return res.status(400).json({ error: 'Subject is too long (max 200 characters).' });
    }
    if (message.length < 10 || message.length > 4000) {
      return res.status(400).json({ error: 'Message must be between 10 and 4000 characters.' });
    }

    if (!isDbConfigured()) {
      return res.status(200).json({ ok: true, mode: 'demo' });
    }

    try {
      const sql = getSql();
      const rows = (await sql`
        INSERT INTO contact_messages (name, email, subject, message, language)
        VALUES (${name}, ${email}, ${subject || null}, ${message}, ${language})
        RETURNING id
      `) as Array<{ id: number }>;

      return res.status(201).json({ ok: true, mode: 'db', id: rows[0]?.id });
    } catch (err) {
      console.error('POST /api/contact error:', err);
      return res.status(500).json({ error: 'Failed to submit message' });
    }
  }

  if (req.method === 'GET') {
    if (!requireAdmin(req, res)) return;
    if (!isDbConfigured()) {
      return res.status(200).json({ messages: [], dbConfigured: false });
    }

    try {
      const sql = getSql();
      const messages = await sql`
        SELECT id, name, email, subject, message, language, is_read, created_at
        FROM contact_messages
        ORDER BY created_at DESC
        LIMIT 100
      `;
      return res.status(200).json({ messages, dbConfigured: true });
    } catch (err) {
      console.error('GET /api/contact error:', err);
      return res.status(500).json({ error: 'Failed to load messages' });
    }
  }

  if (req.method === 'PATCH') {
    if (!requireAdmin(req, res)) return;
    if (!isDbConfigured()) {
      return res.status(503).json({ error: 'DATABASE_URL is not configured' });
    }

    const body = (req.body ?? {}) as { id?: number; isRead?: boolean };
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0 || typeof body.isRead !== 'boolean') {
      return res.status(400).json({ error: 'Invalid id or isRead value' });
    }

    try {
      const sql = getSql();
      await sql`
        UPDATE contact_messages SET is_read = ${body.isRead} WHERE id = ${id}
      `;
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('PATCH /api/contact error:', err);
      return res.status(500).json({ error: 'Failed to update message status' });
    }
  }

  res.setHeader('Allow', 'GET, POST, PATCH');
  return res.status(405).json({ error: 'Method not allowed' });
}
