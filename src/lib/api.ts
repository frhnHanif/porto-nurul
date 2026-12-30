import type { Language, PortfolioContent } from '../types/portfolio';

export interface AuthStatus {
  authenticated: boolean;
  adminConfigured: boolean;
  dbConfigured: boolean;
  blobConfigured: boolean;
  apiAvailable: boolean;
}

export interface ContentFetchResult {
  payload: Partial<PortfolioContent> | null;
  updatedAt: string | null;
  source: 'db' | 'seed' | 'fallback';
}

export interface SaveContentResult {
  ok: boolean;
  mode: 'db' | 'local';
  updatedAt?: string;
  error?: string;
}

export interface ContactSubmitResult {
  ok: boolean;
  mode: 'db' | 'demo' | 'local' | 'accepted';
  error?: string;
}

export interface MediaAssetRow {
  id: number;
  url: string;
  blob_pathname: string | null;
  filename: string;
  mime_type: string | null;
  size_bytes: number | null;
  category: string;
  alt_en: string;
  alt_id: string;
  created_at: string;
}

export interface ContactMessageRow {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  language: string;
  is_read: boolean;
  created_at: string;
}

async function safeJson<T>(res: Response): Promise<T | null> {
  const ct = res.headers.get('content-type') ?? '';
  if (!ct.includes('application/json')) return null;
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchAuthStatus(): Promise<AuthStatus> {
  try {
    const res = await fetch('/api/auth', { credentials: 'include' });
    const data = await safeJson<Omit<AuthStatus, 'apiAvailable'>>(res);
    if (!res.ok || !data) {
      return {
        authenticated: false,
        adminConfigured: false,
        dbConfigured: false,
        blobConfigured: false,
        apiAvailable: false,
      };
    }
    return { ...data, apiAvailable: true };
  } catch {
    return {
      authenticated: false,
      adminConfigured: false,
      dbConfigured: false,
      blobConfigured: false,
      apiAvailable: false,
    };
  }
}

export async function loginAdmin(password: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'login', password }),
    });
    const data = await safeJson<{ authenticated?: boolean; error?: string }>(res);
    if (!res.ok || !data?.authenticated) {
      return { ok: false, error: data?.error ?? 'Login failed' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error' };
  }
}

export async function logoutAdmin(): Promise<void> {
  try {
    await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action: 'logout' }),
    });
  } catch {
    // ignore
  }
}

export async function fetchRemoteContent(): Promise<ContentFetchResult> {
  try {
    const res = await fetch('/api/content', { cache: 'no-store' });
    const data = await safeJson<ContentFetchResult>(res);
    if (!res.ok || !data) {
      return { payload: null, updatedAt: null, source: 'fallback' };
    }
    return data;
  } catch {
    return { payload: null, updatedAt: null, source: 'fallback' };
  }
}

export async function saveRemoteContent(payload: PortfolioContent): Promise<SaveContentResult> {
  try {
    const res = await fetch('/api/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const data = await safeJson<{ ok?: boolean; updatedAt?: string; error?: string }>(res);
    if (res.status === 404 || res.status === 503 || !data) {
      return { ok: true, mode: 'local' };
    }
    if (!res.ok || !data.ok) {
      return { ok: false, mode: 'db', error: data.error ?? 'Failed to save to database' };
    }
    return { ok: true, mode: 'db', updatedAt: data.updatedAt };
  } catch {
    return { ok: true, mode: 'local' };
  }
}

export async function submitContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
  language: Language;
  company: string;
}): Promise<ContactSubmitResult> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const data = await safeJson<{ ok?: boolean; mode?: 'db' | 'demo' | 'accepted'; error?: string }>(
      res
    );
    if (res.status === 404 || !data) {
      return { ok: true, mode: 'local' };
    }
    if (!res.ok || !data.ok) {
      return { ok: false, mode: 'db', error: data.error ?? 'Failed to send message' };
    }
    return { ok: true, mode: data.mode ?? 'db' };
  } catch {
    return { ok: true, mode: 'local' };
  }
}

export async function fetchMediaAssets(): Promise<{
  assets: MediaAssetRow[];
  dbConfigured: boolean;
  blobConfigured: boolean;
  ok: boolean;
}> {
  try {
    const res = await fetch('/api/media', { credentials: 'include', cache: 'no-store' });
    const data = await safeJson<{
      assets: MediaAssetRow[];
      dbConfigured: boolean;
      blobConfigured: boolean;
    }>(res);
    if (!res.ok || !data) {
      return { assets: [], dbConfigured: false, blobConfigured: false, ok: false };
    }
    return { ...data, ok: true };
  } catch {
    return { assets: [], dbConfigured: false, blobConfigured: false, ok: false };
  }
}

export async function uploadMediaAsset(input: {
  filename: string;
  mimeType: string;
  base64Data: string;
  category: string;
  altEn: string;
  altId: string;
}): Promise<{ ok: boolean; asset?: MediaAssetRow; error?: string }> {
  try {
    const res = await fetch('/api/media', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ mode: 'upload', ...input }),
    });
    const data = await safeJson<{ asset?: MediaAssetRow; error?: string }>(res);
    if (!res.ok || !data?.asset) {
      return { ok: false, error: data?.error ?? 'Upload failed' };
    }
    return { ok: true, asset: data.asset };
  } catch {
    return { ok: false, error: 'Network error during upload' };
  }
}

export async function addMediaByUrl(input: {
  url: string;
  filename: string;
  mimeType?: string;
  blobPathname?: string | null;
  sizeBytes?: number | null;
  category: string;
  altEn: string;
  altId: string;
}): Promise<{ ok: boolean; asset?: MediaAssetRow; error?: string }> {
  try {
    const res = await fetch('/api/media', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ mode: 'url', ...input }),
    });
    const data = await safeJson<{ asset?: MediaAssetRow; error?: string }>(res);
    if (!res.ok || !data?.asset) {
      return { ok: false, error: data?.error ?? 'Failed to add URL' };
    }
    return { ok: true, asset: data.asset };
  } catch {
    return { ok: false, error: 'Network error' };
  }
}

export async function deleteMediaAsset(id: number): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`/api/media?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const data = await safeJson<{ ok?: boolean; error?: string }>(res);
    if (!res.ok || !data?.ok) {
      return { ok: false, error: data?.error ?? 'Delete failed' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error' };
  }
}

export async function fetchContactMessages(): Promise<{
  messages: ContactMessageRow[];
  dbConfigured: boolean;
  ok: boolean;
}> {
  try {
    const res = await fetch('/api/contact', { credentials: 'include', cache: 'no-store' });
    const data = await safeJson<{ messages: ContactMessageRow[]; dbConfigured: boolean }>(res);
    if (!res.ok || !data) {
      return { messages: [], dbConfigured: false, ok: false };
    }
    return { ...data, ok: true };
  } catch {
    return { messages: [], dbConfigured: false, ok: false };
  }
}

export async function markContactMessageRead(
  id: number,
  isRead: boolean
): Promise<{ ok: boolean }> {
  try {
    const res = await fetch('/api/contact', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ id, isRead }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}
