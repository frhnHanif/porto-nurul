import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { isRequestAuthenticated } from './_lib/auth.js';
import { isBlobConfigured } from './_lib/db.js';

const ALLOWED_CONTENT_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
  'video/mp4',
  'video/webm',
  'video/quicktime',
];

const MAX_CLIENT_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!isBlobConfigured()) {
    return res.status(503).json({ error: 'BLOB_READ_WRITE_TOKEN is not configured' });
  }

  const body = req.body as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async () => {
        // Authenticate admin only when issuing a client upload token
        if (!isRequestAuthenticated(req)) {
          throw new Error('Unauthorized');
        }
        return {
          allowedContentTypes: ALLOWED_CONTENT_TYPES,
          maximumSizeInBytes: MAX_CLIENT_UPLOAD_BYTES,
          addRandomSuffix: false,
        };
      },
      onUploadCompleted: async () => {
        // Metadata registration is handled explicitly via POST /api/media (mode: 'url')
      },
    });

    return res.status(200).json(jsonResponse);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Upload initialization failed';
    if (message === 'Unauthorized') {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    return res.status(400).json({ error: message });
  }
}
