import { upload } from '@vercel/blob/client';
import { addMediaByUrl, uploadMediaAsset, type MediaAssetRow } from './api';

export const MAX_UPLOAD_BYTES = Math.floor(3.2 * 1024 * 1024); // server-proxied fallback
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB direct Vercel Blob client upload

const ALLOWED_IMAGE_AND_PDF = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

const ALLOWED_VIDEO = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
]);

export function isVideoMedia(src?: string, mediaType?: 'image' | 'video'): boolean {
  if (mediaType === 'video') return true;
  if (!src) return false;
  const trimmed = src.trim();
  if (trimmed.startsWith('data:video/')) return true;
  return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(trimmed);
}

function sanitizeFilename(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return cleaned || `asset-${Date.now()}`;
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

async function compressImageIfNeeded(file: File): Promise<string> {
  const dataUrl = await readAsDataUrl(file);
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return dataUrl;
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxWidth = 1200;
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(dataUrl);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/webp', 0.8));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export async function uploadFileSmart(options: {
  file: File;
  category: string;
  altEn?: string;
  altId?: string;
  cloudReady: boolean;
}): Promise<{ ok: boolean; asset?: MediaAssetRow; error?: string; mode?: 'cloud' | 'local' }> {
  const { file, category, altEn = '', altId = '', cloudReady } = options;
  const mime = file.type.toLowerCase();
  const isVideo = ALLOWED_VIDEO.has(mime) || mime.startsWith('video/');

  if (!isVideo && !ALLOWED_IMAGE_AND_PDF.has(mime)) {
    return {
      ok: false,
      error: `Unsupported file type (${file.type || 'unknown'}). Use JPG, PNG, WebP, GIF, PDF, MP4, WebM, or MOV.`,
    };
  }

  if (isVideo && file.size > MAX_VIDEO_BYTES) {
    return {
      ok: false,
      error: `"${file.name}" exceeds 50 MB video limit. Please compress to MP4 (H.264) before uploading.`,
    };
  }

  if (!isVideo && !cloudReady && file.size > MAX_UPLOAD_BYTES) {
    return {
      ok: false,
      error: `"${file.name}" exceeds 3.2 MB limit. Please compress it before uploading.`,
    };
  }

  if (!isVideo && cloudReady && file.size > MAX_VIDEO_BYTES) {
    return {
      ok: false,
      error: `"${file.name}" exceeds 50 MB limit.`,
    };
  }

  try {
    if (cloudReady) {
      // Direct client upload for videos and large files (> 3.2 MB) to bypass serverless payload limits
      if (isVideo || file.size > MAX_UPLOAD_BYTES) {
        const safeName = sanitizeFilename(file.name);
        const pathname = `porto-nurul/${category}/${Date.now()}-${safeName}`;

        const blob = await upload(pathname, file, {
          access: 'public',
          handleUploadUrl: '/api/media-upload',
          contentType: mime || 'application/octet-stream',
          multipart: file.size > 4.5 * 1024 * 1024,
        });

        const registered = await addMediaByUrl({
          url: blob.url,
          blobPathname: blob.pathname,
          filename: file.name,
          mimeType: mime || blob.contentType,
          sizeBytes: file.size,
          category,
          altEn,
          altId,
        });

        if (!registered.ok || !registered.asset) {
          return { ok: false, error: registered.error || 'Uploaded, but failed to save metadata.' };
        }
        return { ok: true, asset: registered.asset, mode: 'cloud' };
      }

      // Standard upload for smaller images & PDFs
      const base64Data = await readAsDataUrl(file);
      const res = await uploadMediaAsset({
        filename: file.name,
        mimeType: mime,
        base64Data,
        category,
        altEn,
        altId,
      });
      if (!res.ok || !res.asset) {
        return { ok: false, error: res.error || 'Upload failed.' };
      }
      return { ok: true, asset: res.asset, mode: 'cloud' };
    }

    // Local preview mode
    const localUrl = isVideo ? URL.createObjectURL(file) : await compressImageIfNeeded(file);
    const localAsset: MediaAssetRow = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      url: localUrl,
      blob_pathname: null,
      filename: file.name,
      mime_type: mime || (isVideo ? 'video/mp4' : 'image/webp'),
      size_bytes: file.size,
      category,
      alt_en: altEn,
      alt_id: altId,
      created_at: new Date().toISOString(),
    };
    return { ok: true, asset: localAsset, mode: 'local' };
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    return { ok: false, error: msg || `Failed to process "${file.name}".` };
  }
}
