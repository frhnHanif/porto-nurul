import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSql, isDbConfigured } from './_lib/db.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    if (!isDbConfigured()) {
      return res.status(200).json({ count: 0, mode: 'demo' });
    }

    try {
      const sql = getSql();
      const rows = (await sql`
        SELECT count FROM portfolio_stats WHERE key = 'appreciations' LIMIT 1
      `) as Array<{ count: number }>;
      return res.status(200).json({ count: rows[0]?.count ?? 0, mode: 'db' });
    } catch (err) {
      console.error('GET /api/appreciate error:', err);
      return res.status(500).json({ error: 'Failed to load count' });
    }
  }

  if (req.method === 'POST') {
    if (!isDbConfigured()) {
      return res.status(200).json({ count: 1, mode: 'demo' });
    }

    try {
      const sql = getSql();
      const rows = (await sql`
        INSERT INTO portfolio_stats (key, count, updated_at)
        VALUES ('appreciations', 1, NOW())
        ON CONFLICT (key)
        DO UPDATE SET count = portfolio_stats.count + 1, updated_at = NOW()
        RETURNING count
      `) as Array<{ count: number }>;
      return res.status(200).json({ count: rows[0]?.count ?? 1, mode: 'db' });
    } catch (err) {
      console.error('POST /api/appreciate error:', err);
      return res.status(500).json({ error: 'Failed to update count' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}
