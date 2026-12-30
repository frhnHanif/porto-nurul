import { del, put } from '@vercel/blob';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { requireAdmin } from './_lib/auth.js';
import { getSql, isBlobConfigured, isDbConfigured } from './_lib/db.js';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

const MAX_UPLOAD_BYTES = Math.floor(3.2 * 1024 * 1024); // ~3.2 MB decoded

function sanitizeFilename(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return cleaned || `asset-${Date.now()}`;
}

function isSafeMediaUrl(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  );
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!requireAdmin(req, res)) return;

  if (req.method === 'GET') {
    if (!isDbConfigured()) {
      return res.status(200).json({
        assets: [],
        dbConfigured: false,
        blobConfigured: isBlobConfigured(),
      });
    }

    try {
      const sql = getSql();
      const assets = await sql`
        SELECT id, url, blob_pathname, filename, mime_type, size_bytes, category, alt_en, alt_id, created_at
        FROM media_assets
        ORDER BY created_at DESC
        LIMIT 200
      `;
      return res.status(200).json({
        assets,
        dbConfigured: true,
        blobConfigured: isBlobConfigured(),
      });
    } catch (err) {
      console.error('GET /api/media error:', err);
      return res.status(500).json({ error: 'Failed to load media library' });
    }
  }

  if (req.method === 'POST') {
    if (!isDbConfigured()) {
      return res.status(503).json({ error: 'DATABASE_URL is not configured' });
    }

    const body = (req.body ?? {}) as {
      mode?: 'upload' | 'url';
      filename?: string;
      mimeType?: string;
      base64Data?: string;
      url?: string;
      blobPathname?: string | null;
      sizeBytes?: number | null;
      category?: string;
      altEn?: string;
      altId?: string;
    };

    const category = (body.category ?? 'general').slice(0, 64);
    const altEn = (body.altEn ?? '').slice(0, 300);
    const altId = (body.altId ?? '').slice(0, 300);

    try {
      const sql = getSql();

      if (body.mode === 'upload') {
        if (!isBlobConfigured()) {
          return res.status(503).json({ error: 'BLOB_READ_WRITE_TOKEN is not configured' });
        }

        const mimeType = (body.mimeType ?? '').trim().toLowerCase();
        if (!ALLOWED_MIME_TYPES.has(mimeType)) {
          return res.status(400).json({ error: 'Unsupported file type. Use JPG, PNG, WebP, GIF, or PDF.' });
        }

        if (!body.base64Data || typeof body.base64Data !== 'string') {
          return res.status(400).json({ error: 'Missing file data' });
        }

        const rawBase64 = body.base64Data.includes(',')
          ? body.base64Data.split(',')[1]
          : body.base64Data;
        const buffer = Buffer.from(rawBase64, 'base64');

        if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
          return res.status(400).json({ error: 'File size must be between 1 byte and 3.2 MB.' });
        }

        const safeName = sanitizeFilename(body.filename ?? 'upload');
        const blobPath = `porto-nurul/${category}/${Date.now()}-${safeName}`;

        const blob = await put(blobPath, buffer, {
          access: 'public',
          contentType: mimeType,
          addRandomSuffix: false,
        });

        const inserted = (await sql`
          INSERT INTO media_assets (url, blob_pathname, filename, mime_type, size_bytes, category, alt_en, alt_id)
          VALUES (${blob.url}, ${blob.pathname}, ${safeName}, ${mimeType}, ${buffer.length}, ${category}, ${altEn}, ${altId})
          RETURNING id, url, blob_pathname, filename, mime_type, size_bytes, category, alt_en, alt_id, created_at
        `) as Array<Record<string, unknown>>;

        return res.status(201).json({ asset: inserted[0] });
      }

      if (body.mode === 'url') {
        const url = (body.url ?? '').trim();
        if (!url || !isSafeMediaUrl(url)) {
          return res.status(400).json({ error: 'URL must start with https://, http://, or /' });
        }
        const safeName = sanitizeFilename(body.filename || url.split('/').pop() || 'external-media');
        const mimeType = (body.mimeType ?? 'image/external').slice(0, 100);
        const blobPathname =
          typeof body.blobPathname === 'string' && body.blobPathname.trim()
            ? body.blobPathname.trim().slice(0, 500)
            : null;
        const sizeBytes =
          typeof body.sizeBytes === 'number' && Number.isFinite(body.sizeBytes) && body.sizeBytes >= 0
            ? Math.round(body.sizeBytes)
            : null;

        const inserted = (await sql`
          INSERT INTO media_assets (url, blob_pathname, filename, mime_type, size_bytes, category, alt_en, alt_id)
          VALUES (${url}, ${blobPathname}, ${safeName}, ${mimeType}, ${sizeBytes}, ${category}, ${altEn}, ${altId})
          RETURNING id, url, blob_pathname, filename, mime_type, size_bytes, category, alt_en, alt_id, created_at
        `) as Array<Record<string, unknown>>;

        return res.status(201).json({ asset: inserted[0] });
      }

      return res.status(400).json({ error: 'Invalid mode. Expected "upload" or "url".' });
    } catch (err) {
      console.error('POST /api/media error:', err);
      return res.status(500).json({ error: 'Failed to store media asset' });
    }
  }

  if (req.method === 'DELETE') {
    if (!isDbConfigured()) {
      return res.status(503).json({ error: 'DATABASE_URL is not configured' });
    }

    const rawId = req.query.id ?? (req.body as { id?: unknown } | undefined)?.id;
    const id = Number(Array.isArray(rawId) ? rawId[0] : rawId);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid media asset id' });
    }

    try {
      const sql = getSql();
      const rows = (await sql`
        SELECT id, url, blob_pathname FROM media_assets WHERE id = ${id} LIMIT 1
      `) as Array<{ id: number; url: string; blob_pathname: string | null }>;

      const asset = rows[0];
      if (!asset) {
        return res.status(404).json({ error: 'Media asset not found' });
      }

      if (asset.blob_pathname && isBlobConfigured()) {
        try {
          await del(asset.url);
        } catch (blobErr) {
          console.warn('Blob delete warning:', blobErr);
        }
      }

      await sql`DELETE FROM media_assets WHERE id = ${id}`;
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('DELETE /api/media error:', err);
      return res.status(500).json({ error: 'Failed to delete media asset' });
    }
  }

  res.setHeader('Allow', 'GET, POST, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
