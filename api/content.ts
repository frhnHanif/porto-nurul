import type { VercelRequest, VercelResponse } from '@vercel/node';
import { requireAdmin } from './_lib/auth.js';
import { getSql, isDbConfigured } from './_lib/db.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'public, s-maxage=15, stale-while-revalidate=60');
    if (!isDbConfigured()) {
      return res.status(200).json({ payload: null, updatedAt: null, source: 'fallback' });
    }

    try {
      const sql = getSql();
      const rows = (await sql`
        SELECT payload, updated_at
        FROM portfolio_content
        WHERE id = 'main'
        LIMIT 1
      `) as Array<{ payload: unknown; updated_at: string }>;

      const row = rows[0];
      if (!row) {
        return res.status(200).json({ payload: null, updatedAt: null, source: 'seed' });
      }
      return res.status(200).json({
        payload: row.payload,
        updatedAt: row.updated_at,
        source: 'db',
      });
    } catch (err) {
      console.error('GET /api/content error:', err);
      return res.status(500).json({ error: 'Failed to load portfolio content' });
    }
  }

  if (req.method === 'PUT') {
    if (!requireAdmin(req, res)) return;

    if (!isDbConfigured()) {
      return res.status(503).json({ error: 'DATABASE_URL is not configured' });
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (
      !body ||
      typeof body !== 'object' ||
      !Array.isArray(body.sections) ||
      typeof body.profile !== 'object' ||
      body.profile === null
    ) {
      return res.status(400).json({ error: 'Invalid portfolio content payload' });
    }

    try {
      const sql = getSql();
      const serialized = JSON.stringify(body);
      const rows = (await sql`
        INSERT INTO portfolio_content (id, payload, updated_at)
        VALUES ('main', ${serialized}::jsonb, NOW())
        ON CONFLICT (id)
        DO UPDATE SET payload = EXCLUDED.payload, updated_at = NOW()
        RETURNING updated_at
      `) as Array<{ updated_at: string }>;

      return res.status(200).json({
        ok: true,
        updatedAt: rows[0]?.updated_at ?? new Date().toISOString(),
      });
    } catch (err) {
      console.error('PUT /api/content error:', err);
      return res.status(500).json({ error: 'Failed to save portfolio content' });
    }
  }

  res.setHeader('Allow', 'GET, PUT');
  return res.status(405).json({ error: 'Method not allowed' });
}
