import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { loginAdmin } from '../../lib/api';

interface AdminLoginProps {
  onSuccess: () => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!password.trim()) {
      setError('Please enter your admin passcode.');
      return;
    }

    setLoading(true);
    const result = await loginAdmin(password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error || 'Invalid passcode.');
      return;
    }

    onSuccess();
  };

  return (
    <main className="mx-auto flex min-h-[82vh] w-[min(92%,460px)] items-center pb-16 pt-28">
      <div className="w-full rounded-3xl border border-line bg-surface/95 p-7 shadow-xl backdrop-blur-md sm:p-9">
        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-border bg-accent-soft text-accent">
          <Lock className="h-5 w-5" />
        </div>
        <div className="section-label">Protected Route</div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink">
          /edit-media Login
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Enter the admin passcode configured on your server to manage layout order, bilingual
          content, media uploads, and contact inbox.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-passcode"
              className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
            >
              Admin Passcode
            </label>
            <div className="relative">
              <input
                id="admin-passcode"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                autoFocus
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-line bg-surface-2 py-3 pl-4 pr-11 text-sm text-ink placeholder:text-muted/50 focus:border-accent focus:outline-none disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted hover:text-ink"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <span>Unlock CMS</span>
            )}
          </button>
        </form>

        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
