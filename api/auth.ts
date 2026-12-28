import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  clearSessionCookie,
  createSessionToken,
  isAdminConfigured,
  isRequestAuthenticated,
  setSessionCookie,
  verifyPasscode,
} from './_lib/auth.js';
import { isBlobConfigured, isDbConfigured } from './_lib/db.js';

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    return res.status(200).json({
      authenticated: isRequestAuthenticated(req),
      adminConfigured: isAdminConfigured(),
      dbConfigured: isDbConfigured(),
      blobConfigured: isBlobConfigured(),
    });
  }

  if (req.method === 'POST') {
    const body = (req.body ?? {}) as { action?: string; password?: string };

    if (body.action === 'logout') {
      clearSessionCookie(res);
      return res.status(200).json({ authenticated: false });
    }

    if (body.action === 'login') {
      if (!isAdminConfigured()) {
        return res.status(503).json({
          error: 'ADMIN_PASSWORD is not configured on server',
          adminConfigured: false,
        });
      }

      if (!body.password || !verifyPasscode(body.password)) {
        return res.status(401).json({ error: 'Invalid passcode' });
      }

      const token = createSessionToken();
      setSessionCookie(res, token);
      return res.status(200).json({ authenticated: true });
    }

    return res.status(400).json({ error: 'Invalid action' });
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}
