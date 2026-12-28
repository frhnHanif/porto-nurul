import crypto from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export const SESSION_COOKIE_NAME = 'porto_nurul_admin';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD?.trim());
}

function getSessionSecret(): string {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit) return explicit;
  const adminPassword = process.env.ADMIN_PASSWORD?.trim() ?? 'local-dev-fallback';
  return crypto.createHash('sha256').update(`${adminPassword}:session`).digest('hex');
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value).digest();
}

export function verifyPasscode(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD?.trim();
  if (!expected || typeof input !== 'string') return false;
  const a = sha256Buffer(input);
  const b = sha256Buffer(expected);
  return crypto.timingSafeEqual(a, b);
}

function sign(payloadBase64: string): string {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(payloadBase64)
    .digest('base64url');
}

export function createSessionToken(): string {
  const payload = {
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  };
  const payloadBase64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = sign(payloadBase64);
  return `${payloadBase64}.${signature}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [payloadBase64, signature] = parts;
  if (!payloadBase64 || !signature) return false;

  const expectedSig = sign(payloadBase64);
  const a = Buffer.from(signature, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payloadBase64, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

export function parseCookieHeader(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    result[key] = decodeURIComponent(val);
  }
  return result;
}

export function isRequestAuthenticated(req: VercelRequest): boolean {
  if (!isAdminConfigured()) return false;
  const cookies = parseCookieHeader(req.headers.cookie);
  return verifySessionToken(cookies[SESSION_COOKIE_NAME]);
}

function isProductionCookie(): boolean {
  return process.env.VERCEL === '1' || process.env.NODE_ENV === 'production';
}

export function setSessionCookie(res: VercelResponse, token: string): void {
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isProductionCookie()) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function clearSessionCookie(res: VercelResponse): void {
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    'Max-Age=0',
  ];
  if (isProductionCookie()) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function requireAdmin(req: VercelRequest, res: VercelResponse): boolean {
  if (isRequestAuthenticated(req)) return true;
  res.status(401).json({ error: 'Unauthorized' });
  return false;
}
