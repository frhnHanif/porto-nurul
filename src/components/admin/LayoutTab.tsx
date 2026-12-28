import { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, GripVertical, Navigation } from 'lucide-react';
import type { PortfolioContent, SectionConfig } from '../../types/portfolio';

interface LayoutTabProps {
  draft: PortfolioContent;
  onChange: (next: PortfolioContent) => void;
}

export function LayoutTab({ draft, onChange }: LayoutTabProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const sorted = [...draft.sections].sort((a, b) => a.order - b.order);

  const commitOrder = (nextList: SectionConfig[]) => {
    const reindexed = nextList.map((s, idx) => ({ ...s, order: idx + 1 }));
    onChange({ ...draft, sections: reindexed });
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    commitOrder(copy);
  };

  const updateSection = (id: SectionConfig['id'], patch: Partial<SectionConfig>) => {
    const updated = sorted.map((s) => (s.id === id ? { ...s, ...patch } : s));
    onChange({ ...draft, sections: updated });
  };

  const navPreview = sorted.filter((s) => s.visible && s.showInNavbar);

  return (
    <div className="space-y-6">
      {/* Live Navbar Preview */}
      <div className="rounded-2xl border border-accent-border bg-surface-2 p-5">
        <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          <Navigation className="h-3.5 w-3.5" />
          <span>Live Navbar Order Preview (EN / ID)</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3">
          <span className="font-mono text-xs font-extrabold tracking-[0.14em] text-ink">
            [{draft.profile.brandMark}] {draft.profile.brandText}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {navPreview.length === 0 ? (
              <span className="text-xs italic text-muted">No links enabled in navbar</span>
            ) : (
              navPreview.map((s) => (
                <span
                  key={s.id}
                  className="rounded-md border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-ink"
                >
                  {s.navLabel.en}{' '}
                  <span className="text-muted">/ {s.navLabel.id}</span>
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Section Rows */}
      <div className="space-y-3">
        {sorted.map((section, idx) => (
          <div
            key={section.id}
            draggable
            onDragStart={() => setDragIndex(idx)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragIndex === null || dragIndex === idx) return;
              const copy = [...sorted];
              const [item] = copy.splice(dragIndex, 1);
              copy.splice(idx, 0, item);
              setDragIndex(null);
              commitOrder(copy);
            }}
            onDragEnd={() => setDragIndex(null)}
            className={`rounded-2xl border bg-surface p-4 transition-all ${
              dragIndex === idx
                ? 'border-accent shadow-lg opacity-75'
                : 'border-line hover:border-accent-border'
            } ${!section.visible ? 'opacity-65' : ''}`}
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-3">
                <GripVertical
                  className="hidden h-4 w-4 shrink-0 cursor-grab text-muted sm:block"
                  aria-hidden="true"
                />
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-soft font-mono text-xs font-bold text-accent">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-mono text-xs font-bold text-ink">#{section.id}</p>
                  <p className="text-[11px] text-muted">
                    {section.visible ? 'Visible on homepage' : 'Hidden from homepage'}
                  </p>
                </div>
              </div>

              {/* Editable EN / ID Labels */}
              <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2 lg:max-w-md">
                <input
                  type="text"
                  value={section.navLabel.en}
                  onChange={(e) =>
                    updateSection(section.id, {
                      navLabel: { ...section.navLabel, en: e.target.value },
                    })
                  }
                  placeholder="Label EN"
                  aria-label={`${section.id} EN label`}
                  className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
                />
                <input
                  type="text"
                  value={section.navLabel.id}
                  onChange={(e) =>
                    updateSection(section.id, {
                      navLabel: { ...section.navLabel, id: e.target.value },
                    })
                  }
                  placeholder="Label ID"
                  aria-label={`${section.id} ID label`}
                  className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
                />
              </div>

              {/* Toggles & Reorder */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateSection(section.id, { visible: !section.visible })}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                    section.visible
                      ? 'border-accent-border bg-accent-soft text-accent'
                      : 'border-line bg-surface-2 text-muted'
                  }`}
                >
                  {section.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  <span>Visible</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateSection(section.id, { showInNavbar: !section.showInNavbar })
                  }
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                    section.showInNavbar
                      ? 'border-accent-border bg-accent-soft text-accent'
                      : 'border-line bg-surface-2 text-muted'
                  }`}
                >
                  <Navigation className="h-3 w-3" />
                  <span>Navbar</span>
                </button>

                <div className="ml-auto flex items-center gap-1 lg:ml-1">
                  <button
                    type="button"
                    onClick={() => move(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move section up"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink transition-colors hover:border-accent-border hover:text-accent disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(idx, 1)}
                    disabled={idx === sorted.length - 1}
                    aria-label="Move section down"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink transition-colors hover:border-accent-border hover:text-accent disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
