import { uploadMediaAsset, type MediaAssetRow } from './api';

export const MAX_UPLOAD_BYTES = Math.floor(3.2 * 1024 * 1024);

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

  const allowed = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'application/pdf',
  ];
  if (!allowed.includes(file.type.toLowerCase())) {
    return {
      ok: false,
      error: `Unsupported file type (${file.type || 'unknown'}). Use JPG, PNG, WebP, GIF, or PDF.`,
    };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      ok: false,
      error: `"${file.name}" exceeds 3.2 MB limit. Please compress it before uploading.`,
    };
  }

  try {
    if (cloudReady) {
      const base64Data = await readAsDataUrl(file);
      const res = await uploadMediaAsset({
        filename: file.name,
        mimeType: file.type,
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

    const dataUrl = await compressImageIfNeeded(file);
    const localAsset: MediaAssetRow = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      url: dataUrl,
      blob_pathname: null,
      filename: file.name,
      mime_type: file.type,
      size_bytes: file.size,
      category,
      alt_en: altEn,
      alt_id: altId,
      created_at: new Date().toISOString(),
    };
    return { ok: true, asset: localAsset, mode: 'local' };
  } catch {
    return { ok: false, error: `Failed to process "${file.name}".` };
  }
}
