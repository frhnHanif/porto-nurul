import { useState } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2, Upload } from 'lucide-react';
import type {
  AwardItem,
  DesignWorkItem,
  ExperienceItem,
  Language,
  LocalizedText,
  MediaSlot,
  OrganizationItem,
  PortfolioContent,
  ProjectItem,
  TrainingItem,
} from '../../types/portfolio';
import { MediaGalleryField } from './MediaGalleryField';
import { MediaSlotField, type DirectUploadFn } from './MediaSlotField';

interface ContentTabProps {
  draft: PortfolioContent;
  onChange: (next: PortfolioContent) => void;
  onOpenPicker: (onSelect: (url: string, mimeType?: string) => void) => void;
  onDirectUpload: DirectUploadFn;
}

type GroupKey =
  | 'profile'
  | 'hero-about'
  | 'capabilities'
  | 'projects'
  | 'design'
  | 'experience'
  | 'organizations'
  | 'trainings'
  | 'awards'
  | 'contact';

function swap<T>(arr: T[], idx: number, delta: -1 | 1): T[] {
  const target = idx + delta;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(idx, 1);
  copy.splice(target, 0, item);
  return copy;
}

function emptyLoc(): LocalizedText {
  return { en: '', id: '' };
}

function emptySlot(label: string, ratio = '16/10'): MediaSlot {
  return { src: '', alt: { en: label, id: label }, placeholderLabel: label, aspectRatio: ratio };
}

function splitCoverAndGallery(
  all: MediaSlot[],
  fallbackLabel: string,
  ratio: string
): { cover: MediaSlot; gallery: MediaSlot[] } {
  if (all.length === 0) {
    return { cover: emptySlot(fallbackLabel, ratio), gallery: [] };
  }
  return { cover: all[0], gallery: all.slice(1) };
}

const inputCls =
  'w-full rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none';
const labelCls =
  'mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted';

export function ContentTab({
  draft,
  onChange,
  onOpenPicker,
  onDirectUpload,
}: ContentTabProps) {
  const [group, setGroup] = useState<GroupKey>('profile');
  const [edLang, setEdLang] = useState<Language>('en');

  const groups: Array<{ key: GroupKey; label: string }> = [
    { key: 'profile', label: 'Profile & PDFs' },
    { key: 'hero-about', label: 'Hero & About' },
    { key: 'capabilities', label: 'Capabilities' },
    { key: 'projects', label: `Projects (${draft.projects.length})` },
    { key: 'design', label: `Design (${draft.designWorks.length})` },
    { key: 'experience', label: `Experience (${draft.experiences.length})` },
    { key: 'organizations', label: `Orgs (${draft.organizations.length})` },
    { key: 'trainings', label: `Trainings (${draft.trainings.length})` },
    { key: 'awards', label: `Awards (${draft.awards.length})` },
    { key: 'contact', label: 'Contact' },
  ];

  const updateLocalized = (obj: LocalizedText, val: string): LocalizedText => ({
    ...obj,
    [edLang]: val,
  });

  const renderReorderBtns = (
    idx: number,
    len: number,
    onMove: (d: -1 | 1) => void,
    onDel: () => void
  ) => (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onMove(-1)}
        disabled={idx === 0}
        aria-label="Move up"
        className="rounded-lg border border-line bg-surface p-1.5 text-ink hover:border-accent-border hover:text-accent disabled:opacity-35"
      >
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={() => onMove(1)}
        disabled={idx === len - 1}
        aria-label="Move down"
        className="rounded-lg border border-line bg-surface p-1.5 text-ink hover:border-accent-border hover:text-accent disabled:opacity-35"
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onDel}
        aria-label="Delete item"
        className="rounded-lg border border-red-500/20 bg-red-500/5 p-1.5 text-red-600 hover:bg-red-500/15 dark:text-red-400"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Sub-navigation + Editor Language Switch */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-surface p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-1.5">
          {groups.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setGroup(g.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                group === g.key
                  ? 'bg-accent text-white shadow-sm'
                  : 'border border-line bg-surface-2 text-muted hover:text-ink'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="inline-flex shrink-0 items-center self-start rounded-lg border border-line bg-surface-2 p-0.5 font-mono text-[11px] font-semibold lg:self-auto">
          <button
            type="button"
            onClick={() => setEdLang('en')}
            className={`rounded-md px-2.5 py-1 ${edLang === 'en' ? 'bg-ink text-surface' : 'text-muted hover:text-ink'}`}
          >
            Edit EN
          </button>
          <button
            type="button"
            onClick={() => setEdLang('id')}
            className={`rounded-md px-2.5 py-1 ${edLang === 'id' ? 'bg-ink text-surface' : 'text-muted hover:text-ink'}`}
          >
            Edit ID
          </button>
        </div>
      </div>

      {/* Group 1: Profile & PDFs */}
      {group === 'profile' && (
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Full Name</label>
            <input
              className={inputCls}
              value={draft.profile.fullName}
              onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, fullName: e.target.value } })}
            />
          </div>
          <div className="grid grid-cols-[80px_1fr] gap-2">
            <div>
              <label className={labelCls}>Mark</label>
              <input
                className={inputCls}
                value={draft.profile.brandMark}
                onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, brandMark: e.target.value } })}
              />
            </div>
            <div>
              <label className={labelCls}>Navbar Text</label>
              <input
                className={inputCls}
                value={draft.profile.brandText}
                onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, brandText: e.target.value } })}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Location</label>
            <input
              className={inputCls}
              value={draft.profile.location}
              onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, location: e.target.value } })}
            />
          </div>
          <div>
            <label className={labelCls}>Email</label>
            <input
              className={inputCls}
              value={draft.profile.email}
              onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, email: e.target.value } })}
            />
          </div>
          <div>
            <label className={labelCls}>LinkedIn URL</label>
            <input
              className={inputCls}
              value={draft.profile.linkedinUrl}
              onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, linkedinUrl: e.target.value } })}
            />
          </div>
          <div>
            <label className={labelCls}>LinkedIn Label</label>
            <input
              className={inputCls}
              value={draft.profile.linkedinLabel}
              onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, linkedinLabel: e.target.value } })}
            />
          </div>
          <div>
            <label className={labelCls}>WhatsApp Display</label>
            <input
              className={inputCls}
              value={draft.profile.whatsappDisplay}
              onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, whatsappDisplay: e.target.value } })}
            />
          </div>
          <div>
            <label className={labelCls}>WhatsApp URL</label>
            <input
              className={inputCls}
              value={draft.profile.whatsappUrl}
              onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, whatsappUrl: e.target.value } })}
            />
          </div>
          <div>
            <label className={labelCls}>CV PDF URL</label>
            <div className="flex gap-1.5">
              <input
                className={`${inputCls} font-mono`}
                value={draft.profile.cvUrl}
                onChange={(e) => onChange({ ...draft, profile: { ...draft.profile, cvUrl: e.target.value } })}
              />
              <label
                className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg bg-accent px-2.5 text-white hover:opacity-90"
                title="Upload CV PDF"
              >
                <Upload className="h-4 w-4" />
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const res = await onDirectUpload([file], 'docs');
                    if (res[0]) {
                      onChange({ ...draft, profile: { ...draft.profile, cvUrl: res[0].url } });
                    }
                    e.target.value = '';
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() => onOpenPicker((url) => onChange({ ...draft, profile: { ...draft.profile, cvUrl: url } }))}
                className="shrink-0 rounded-lg border border-accent-border bg-accent-soft px-2.5 text-accent"
                title="Pick PDF from Library"
              >
                <ImagePlus className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div>
            <label className={labelCls}>Full Portfolio PDF URL</label>
            <div className="flex gap-1.5">
              <input
                className={`${inputCls} font-mono`}
                value={draft.profile.portfolioPdfUrl}
                onChange={(e) =>
                  onChange({ ...draft, profile: { ...draft.profile, portfolioPdfUrl: e.target.value } })
                }
              />
              <label
                className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg bg-accent px-2.5 text-white hover:opacity-90"
                title="Upload Full Portfolio PDF"
              >
                <Upload className="h-4 w-4" />
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const res = await onDirectUpload([file], 'docs');
                    if (res[0]) {
                      onChange({
                        ...draft,
                        profile: { ...draft.profile, portfolioPdfUrl: res[0].url },
                      });
                    }
                    e.target.value = '';
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  onOpenPicker((url) =>
                    onChange({ ...draft, profile: { ...draft.profile, portfolioPdfUrl: url } })
                  )
                }
                className="shrink-0 rounded-lg border border-accent-border bg-accent-soft px-2.5 text-accent"
                title="Pick PDF from Library"
              >
                <ImagePlus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Group 2: Hero & About */}
      {group === 'hero-about' && (
        <div className="space-y-5">
          <div className="space-y-4 rounded-2xl border border-line bg-surface p-5">
            <h3 className="text-sm font-bold text-ink">Hero Section</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>Backdrop Title (behind portrait)</label>
                <input
                  className={inputCls}
                  value={draft.hero.backdropTitle ?? 'PORTFOLIO'}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      hero: { ...draft.hero, backdropTitle: e.target.value },
                    })
                  }
                  placeholder="PORTFOLIO"
                />
              </div>
              <div>
                <label className={labelCls}>Availability Badge ({edLang.toUpperCase()})</label>
                <input
                  className={inputCls}
                  value={draft.hero.availabilityBadge[edLang]}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      hero: { ...draft.hero, availabilityBadge: updateLocalized(draft.hero.availabilityBadge, e.target.value) },
                    })
                  }
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Tagline ({edLang.toUpperCase()})</label>
              <input
                className={inputCls}
                value={draft.hero.tagline[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    hero: { ...draft.hero, tagline: updateLocalized(draft.hero.tagline, e.target.value) },
                  })
                }
              />
            </div>
            <MediaSlotField
              label="Hero Portrait (PNG cutout)"
              category="profile"
              slot={draft.hero.portrait}
              onChange={(portrait) => onChange({ ...draft, hero: { ...draft.hero, portrait } })}
              onOpenPicker={onOpenPicker}
              onDirectUpload={onDirectUpload}
            />
            <MediaSlotField
              label="Hero Background Photo (full width, 16:9)"
              category="profile"
              slot={
                draft.hero.backgroundPhoto ??
                draft.hero.foregroundOverlay ??
                emptySlot('Hero Background Photo (Full-Width)', '16/9')
              }
              onChange={(backgroundPhoto) =>
                onChange({
                  ...draft,
                  hero: {
                    ...draft.hero,
                    backgroundPhoto,
                    foregroundOverlay: undefined,
                  },
                })
              }
              onOpenPicker={onOpenPicker}
              onDirectUpload={onDirectUpload}
            />
          </div>

          <div className="space-y-4 rounded-2xl border border-line bg-surface p-5">
            <h3 className="text-sm font-bold text-ink">About Section</h3>
            <div>
              <label className={labelCls}>Headline ({edLang.toUpperCase()})</label>
              <input
                className={inputCls}
                value={draft.about.headline[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    about: { ...draft.about, headline: updateLocalized(draft.about.headline, e.target.value) },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Bio ({edLang.toUpperCase()})</label>
              <textarea
                rows={4}
                className={inputCls}
                value={draft.about.bio[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    about: { ...draft.about, bio: updateLocalized(draft.about.bio, e.target.value) },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Languages Summary ({edLang.toUpperCase()})</label>
              <input
                className={inputCls}
                value={draft.about.languageSummary[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    about: {
                      ...draft.about,
                      languageSummary: updateLocalized(draft.about.languageSummary, e.target.value),
                    },
                  })
                }
              />
            </div>
            <MediaSlotField
              label="About Formal Portrait"
              category="profile"
              slot={draft.about.portrait}
              onChange={(portrait) => onChange({ ...draft, about: { ...draft.about, portrait } })}
              onOpenPicker={onOpenPicker}
              onDirectUpload={onDirectUpload}
            />

            {/* Stats */}
            <div className="pt-2">
              <div className="mb-2 flex items-center justify-between">
                <span className={labelCls}>Key Stats ({draft.about.stats.length})</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...draft,
                      about: {
                        ...draft.about,
                        stats: [...draft.about.stats, { label: { en: 'STAT', id: 'STAT' }, value: '0' }],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent"
                >
                  <Plus className="h-3 w-3" /> Add Stat
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {draft.about.stats.map((st, idx) => (
                  <div key={idx} className="flex gap-1.5 rounded-xl border border-line bg-surface-2 p-2">
                    <input
                      className={inputCls}
                      value={st.label[edLang]}
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          about: {
                            ...draft.about,
                            stats: draft.about.stats.map((s, i) =>
                              i === idx ? { ...s, label: updateLocalized(s.label, e.target.value) } : s
                            ),
                          },
                        })
                      }
                      placeholder="Label"
                    />
                    <input
                      className={`${inputCls} w-24 font-mono`}
                      value={st.value}
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          about: {
                            ...draft.about,
                            stats: draft.about.stats.map((s, i) =>
                              i === idx ? { ...s, value: e.target.value } : s
                            ),
                          },
                        })
                      }
                      placeholder="Val"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...draft,
                          about: { ...draft.about, stats: draft.about.stats.filter((_, i) => i !== idx) },
                        })
                      }
                      className="rounded-lg p-1.5 text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Traits */}
            <div className="pt-2">
              <div className="mb-2 flex items-center justify-between">
                <span className={labelCls}>Trait Card Stack ({draft.about.traits.length})</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...draft,
                      about: {
                        ...draft.about,
                        traits: [
                          ...draft.about.traits,
                          {
                            id: `trait-${Date.now()}`,
                            label: { en: 'TRAIT', id: 'KARAKTER' },
                            value: { en: 'New Trait', id: 'Karakter Baru' },
                            note: emptyLoc(),
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent"
                >
                  <Plus className="h-3 w-3" /> Add Trait
                </button>
              </div>
              <div className="space-y-2">
                {draft.about.traits.map((tr, idx) => (
                  <div
                    key={tr.id}
                    className="grid grid-cols-1 gap-2 rounded-xl border border-line bg-surface-2 p-3 sm:grid-cols-[120px_1fr_1fr_auto]"
                  >
                    <input
                      className={inputCls}
                      value={tr.label[edLang]}
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          about: {
                            ...draft.about,
                            traits: draft.about.traits.map((x, i) =>
                              i === idx ? { ...x, label: updateLocalized(x.label, e.target.value) } : x
                            ),
                          },
                        })
                      }
                    />
                    <input
                      className={inputCls}
                      value={tr.value[edLang]}
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          about: {
                            ...draft.about,
                            traits: draft.about.traits.map((x, i) =>
                              i === idx ? { ...x, value: updateLocalized(x.value, e.target.value) } : x
                            ),
                          },
                        })
                      }
                    />
                    <input
                      className={inputCls}
                      value={tr.note[edLang]}
                      placeholder="Short note"
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          about: {
                            ...draft.about,
                            traits: draft.about.traits.map((x, i) =>
                              i === idx ? { ...x, note: updateLocalized(x.note, e.target.value) } : x
                            ),
                          },
                        })
                      }
                    />
                    {renderReorderBtns(
                      idx,
                      draft.about.traits.length,
                      (d) =>
                        onChange({
                          ...draft,
                          about: { ...draft.about, traits: swap(draft.about.traits, idx, d) },
                        }),
                      () =>
                        onChange({
                          ...draft,
                          about: {
                            ...draft.about,
                            traits: draft.about.traits.filter((_, i) => i !== idx),
                          },
                        })
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Group 3: Capabilities */}
      {group === 'capabilities' && (
        <div className="space-y-5">
          <div className="space-y-4 rounded-2xl border border-line bg-surface p-5">
            <div>
              <label className={labelCls}>Section Description ({edLang.toUpperCase()})</label>
              <textarea
                rows={2}
                className={inputCls}
                value={draft.capabilities.description[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    capabilities: {
                      ...draft.capabilities,
                      description: updateLocalized(draft.capabilities.description, e.target.value),
                    },
                  })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <span className={labelCls}>Tools ({draft.capabilities.tools.length})</span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...draft,
                    capabilities: {
                      ...draft.capabilities,
                      tools: [
                        ...draft.capabilities.tools,
                        { name: 'New Tool', group: 'engineering', monogram: 'NT' },
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent"
              >
                <Plus className="h-3 w-3" /> Add Tool
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {draft.capabilities.tools.map((tool, idx) => (
                <div key={idx} className="flex items-center gap-2 rounded-xl border border-line bg-surface-2 p-2">
                  <input
                    className={`${inputCls} w-14 text-center font-mono uppercase`}
                    maxLength={3}
                    value={tool.monogram}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        capabilities: {
                          ...draft.capabilities,
                          tools: draft.capabilities.tools.map((x, i) =>
                            i === idx ? { ...x, monogram: e.target.value } : x
                          ),
                        },
                      })
                    }
                  />
                  <input
                    className={inputCls}
                    value={tool.name}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        capabilities: {
                          ...draft.capabilities,
                          tools: draft.capabilities.tools.map((x, i) =>
                            i === idx ? { ...x, name: e.target.value } : x
                          ),
                        },
                      })
                    }
                  />
                  <select
                    className={`${inputCls} w-32`}
                    value={tool.group}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        capabilities: {
                          ...draft.capabilities,
                          tools: draft.capabilities.tools.map((x, i) =>
                            i === idx ? { ...x, group: e.target.value as 'engineering' | 'design' } : x
                          ),
                        },
                      })
                    }
                  >
                    <option value="engineering">engineering</option>
                    <option value="design">design</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...draft,
                        capabilities: {
                          ...draft.capabilities,
                          tools: draft.capabilities.tools.filter((_, i) => i !== idx),
                        },
                      })
                    }
                    className="rounded-lg p-1.5 text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {draft.capabilities.bentos.map((b, idx) => (
            <div key={b.id} className="space-y-3 rounded-2xl border border-line bg-surface p-5">
              <span className="font-mono text-xs font-bold text-accent">Bento {b.number}</span>
              <input
                className={inputCls}
                value={b.title[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    capabilities: {
                      ...draft.capabilities,
                      bentos: draft.capabilities.bentos.map((x, i) =>
                        i === idx ? { ...x, title: updateLocalized(x.title, e.target.value) } : x
                      ),
                    },
                  })
                }
              />
              <textarea
                rows={2}
                className={inputCls}
                value={b.description[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    capabilities: {
                      ...draft.capabilities,
                      bentos: draft.capabilities.bentos.map((x, i) =>
                        i === idx
                          ? { ...x, description: updateLocalized(x.description, e.target.value) }
                          : x
                      ),
                    },
                  })
                }
              />
              <input
                className={inputCls}
                value={b.tags.join(', ')}
                placeholder="Comma-separated tags"
                onChange={(e) =>
                  onChange({
                    ...draft,
                    capabilities: {
                      ...draft.capabilities,
                      bentos: draft.capabilities.bentos.map((x, i) =>
                        i === idx
                          ? { ...x, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) }
                          : x
                      ),
                    },
                  })
                }
              />
              <MediaSlotField
                label={`Bento ${b.number} Visual`}
                category="general"
                slot={b.visualSlot}
                onChange={(visualSlot) =>
                  onChange({
                    ...draft,
                    capabilities: {
                      ...draft.capabilities,
                      bentos: draft.capabilities.bentos.map((x, i) =>
                        i === idx ? { ...x, visualSlot } : x
                      ),
                    },
                  })
                }
                onOpenPicker={onOpenPicker}
                onDirectUpload={onDirectUpload}
              />
            </div>
          ))}
        </div>
      )}

      {/* Group 4: Engineering Projects (Multi-Photo 5s AutoSwitch) */}
      {group === 'projects' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              const code = String(draft.projects.length + 1).padStart(2, '0');
              const item: ProjectItem = {
                id: `proj-${Date.now()}`,
                code,
                category: 'engineering',
                title: { en: 'New Engineering Project', id: 'Proyek Teknik Baru' },
                shortTitle: { en: 'New Project', id: 'Proyek Baru' },
                organization: { en: 'Organization', id: 'Instansi' },
                period: '2026',
                summary: emptyLoc(),
                details: [],
                scope: [],
                tools: [],
                metrics: [],
                cover: emptySlot(`${code} • New Project`, '16/10'),
                gallery: [],
                targetHash: '/work#engineering',
              };
              onChange({ ...draft, projects: [...draft.projects, item] });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Engineering Project
          </button>

          {draft.projects.map((p, idx) => {
            const combined = [p.cover, ...(p.gallery ?? [])];
            return (
              <div key={p.id} className="space-y-3 rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-accent">
                    #{p.code} — {p.shortTitle.en}
                  </span>
                  {renderReorderBtns(
                    idx,
                    draft.projects.length,
                    (d) =>
                      onChange({
                        ...draft,
                        projects: swap(draft.projects, idx, d).map((x, i) => ({
                          ...x,
                          code: String(i + 1).padStart(2, '0'),
                        })),
                      }),
                    () =>
                      onChange({
                        ...draft,
                        projects: draft.projects.filter((_, i) => i !== idx),
                      })
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Full Title ({edLang.toUpperCase()})</label>
                    <input
                      className={inputCls}
                      value={p.title[edLang]}
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          projects: draft.projects.map((x, i) =>
                            i === idx ? { ...x, title: updateLocalized(x.title, e.target.value) } : x
                          ),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Short Title ({edLang.toUpperCase()})</label>
                    <input
                      className={inputCls}
                      value={p.shortTitle[edLang]}
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          projects: draft.projects.map((x, i) =>
                            i === idx
                              ? { ...x, shortTitle: updateLocalized(x.shortTitle, e.target.value) }
                              : x
                          ),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Organization ({edLang.toUpperCase()})</label>
                    <input
                      className={inputCls}
                      value={p.organization[edLang]}
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          projects: draft.projects.map((x, i) =>
                            i === idx
                              ? { ...x, organization: updateLocalized(x.organization, e.target.value) }
                              : x
                          ),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Period</label>
                    <input
                      className={inputCls}
                      value={p.period}
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          projects: draft.projects.map((x, i) =>
                            i === idx ? { ...x, period: e.target.value } : x
                          ),
                        })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Summary ({edLang.toUpperCase()})</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={p.summary[edLang]}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        projects: draft.projects.map((x, i) =>
                          i === idx ? { ...x, summary: updateLocalized(x.summary, e.target.value) } : x
                        ),
                      })
                    }
                  />
                </div>

                <div>
                  <label className={labelCls}>Tools (comma-separated)</label>
                  <input
                    className={inputCls}
                    value={p.tools.join(', ')}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        projects: draft.projects.map((x, i) =>
                          i === idx
                            ? {
                                ...x,
                                tools: e.target.value
                                  .split(',')
                                  .map((t) => t.trim())
                                  .filter(Boolean),
                              }
                            : x
                        ),
                      })
                    }
                  />
                </div>

                <MediaGalleryField
                  label={`Project ${p.code} Photos`}
                  photos={combined}
                  defaultAspectRatio="16/10"
                  category="projects"
                  baseLabel={p.shortTitle.en || `Project ${p.code}`}
                  onChange={(nextList) => {
                    const { cover, gallery } = splitCoverAndGallery(
                      nextList,
                      `${p.code} • ${p.shortTitle.en}`,
                      '16/10'
                    );
                    onChange({
                      ...draft,
                      projects: draft.projects.map((x, i) =>
                        i === idx ? { ...x, cover, gallery } : x
                      ),
                    });
                  }}
                  onOpenPicker={onOpenPicker}
                  onDirectUpload={onDirectUpload}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Group 5: Design Works (Multi-Photo 5s AutoSwitch) */}
      {group === 'design' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="mb-3 text-sm font-bold text-ink">
              Work Gallery — Featured Design Slide (Slide #7)
            </h3>
            <MediaGalleryField
              label="Featured Design Slide Photos"
              photos={[draft.designShowcaseSlide.cover, ...(draft.designShowcaseSlide.gallery ?? [])]}
              defaultAspectRatio="16/10"
              category="design"
              baseLabel="Design Showcase"
              onChange={(nextList) => {
                const { cover, gallery } = splitCoverAndGallery(
                  nextList,
                  '07 • Design & Presentations',
                  '16/10'
                );
                onChange({
                  ...draft,
                  designShowcaseSlide: { ...draft.designShowcaseSlide, cover, gallery },
                });
              }}
              onOpenPicker={onOpenPicker}
              onDirectUpload={onDirectUpload}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              const code = String(draft.designWorks.length + 1).padStart(2, '0');
              const item: DesignWorkItem = {
                id: `design-${Date.now()}`,
                code,
                category: 'posters',
                categoryLabel: { en: 'Posters', id: 'Poster' },
                title: { en: 'New Design Collection', id: 'Koleksi Desain Baru' },
                client: 'Client / Event',
                year: '2026',
                description: emptyLoc(),
                highlights: [],
                cover: emptySlot(`Design ${code}`, '4/3'),
                gallery: [],
              };
              onChange({ ...draft, designWorks: [...draft.designWorks, item] });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Design Work
          </button>

          {draft.designWorks.map((d, idx) => {
            const combined = [d.cover, ...d.gallery];
            return (
              <div key={d.id} className="space-y-3 rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-accent">
                    #{d.code} — {d.title.en}
                  </span>
                  {renderReorderBtns(
                    idx,
                    draft.designWorks.length,
                    (delta) =>
                      onChange({
                        ...draft,
                        designWorks: swap(draft.designWorks, idx, delta).map((x, i) => ({
                          ...x,
                          code: String(i + 1).padStart(2, '0'),
                        })),
                      }),
                    () =>
                      onChange({
                        ...draft,
                        designWorks: draft.designWorks.filter((_, i) => i !== idx),
                      })
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    className={inputCls}
                    value={d.title[edLang]}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        designWorks: draft.designWorks.map((x, i) =>
                          i === idx ? { ...x, title: updateLocalized(x.title, e.target.value) } : x
                        ),
                      })
                    }
                    placeholder={`Title (${edLang.toUpperCase()})`}
                  />
                  <input
                    className={inputCls}
                    value={d.client}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        designWorks: draft.designWorks.map((x, i) =>
                          i === idx ? { ...x, client: e.target.value } : x
                        ),
                      })
                    }
                    placeholder="Client"
                  />
                  <select
                    className={inputCls}
                    value={d.category}
                    onChange={(e) =>
                      onChange({
                        ...draft,
                        designWorks: draft.designWorks.map((x, i) =>
                          i === idx
                            ? { ...x, category: e.target.value as DesignWorkItem['category'] }
                            : x
                        ),
                      })
                    }
                  >
                    <option value="social-media">social-media</option>
                    <option value="posters">posters</option>
                    <option value="presentations">presentations</option>
                    <option value="banners">banners</option>
                  </select>
                </div>

                <textarea
                  rows={2}
                  className={inputCls}
                  value={d.description[edLang]}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      designWorks: draft.designWorks.map((x, i) =>
                        i === idx
                          ? { ...x, description: updateLocalized(x.description, e.target.value) }
                          : x
                      ),
                    })
                  }
                />

                <MediaGalleryField
                  label={`Design ${d.code} Photos`}
                  photos={combined}
                  defaultAspectRatio="4/3"
                  category="design"
                  baseLabel={d.title.en || `Design ${d.code}`}
                  onChange={(nextList) => {
                    const { cover, gallery } = splitCoverAndGallery(
                      nextList,
                      d.title.en || `Design ${d.code}`,
                      '4/3'
                    );
                    onChange({
                      ...draft,
                      designWorks: draft.designWorks.map((x, i) =>
                        i === idx ? { ...x, cover, gallery } : x
                      ),
                    });
                  }}
                  onOpenPicker={onOpenPicker}
                  onDirectUpload={onDirectUpload}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Group 6: Experience (Multi-Photo 5s AutoSwitch) */}
      {group === 'experience' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              const item: ExperienceItem = {
                id: `exp-${Date.now()}`,
                company: 'New Company',
                role: { en: 'Role Title', id: 'Nama Posisi' },
                period: { en: '2026', id: '2026' },
                status: 'current',
                employmentType: { en: 'Full-Time', id: 'Penuh Waktu' },
                location: 'Indonesia',
                responsibilities: [{ en: 'Describe key contribution.', id: 'Jelaskan kontribusi utama.' }],
                skills: [],
                photos: [emptySlot('Company Photo', '16/10')],
              };
              onChange({ ...draft, experiences: [item, ...draft.experiences] });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Experience
          </button>

          {draft.experiences.map((exp, idx) => (
            <div key={exp.id} className="space-y-3 rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-ink">{exp.company}</span>
                {renderReorderBtns(
                  idx,
                  draft.experiences.length,
                  (d) => onChange({ ...draft, experiences: swap(draft.experiences, idx, d) }),
                  () =>
                    onChange({
                      ...draft,
                      experiences: draft.experiences.filter((_, i) => i !== idx),
                    })
                )}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  className={inputCls}
                  value={exp.company}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      experiences: draft.experiences.map((x, i) =>
                        i === idx ? { ...x, company: e.target.value } : x
                      ),
                    })
                  }
                  placeholder="Company"
                />
                <input
                  className={inputCls}
                  value={exp.role[edLang]}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      experiences: draft.experiences.map((x, i) =>
                        i === idx ? { ...x, role: updateLocalized(x.role, e.target.value) } : x
                      ),
                    })
                  }
                  placeholder="Role"
                />
                <input
                  className={inputCls}
                  value={exp.period[edLang]}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      experiences: draft.experiences.map((x, i) =>
                        i === idx ? { ...x, period: updateLocalized(x.period, e.target.value) } : x
                      ),
                    })
                  }
                  placeholder="Period"
                />
                <select
                  className={inputCls}
                  value={exp.status}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      experiences: draft.experiences.map((x, i) =>
                        i === idx ? { ...x, status: e.target.value as 'current' | 'completed' } : x
                      ),
                    })
                  }
                >
                  <option value="current">current</option>
                  <option value="completed">completed</option>
                </select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={labelCls}>Responsibilities ({edLang.toUpperCase()})</span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...draft,
                        experiences: draft.experiences.map((x, i) =>
                          i === idx ? { ...x, responsibilities: [...x.responsibilities, emptyLoc()] } : x
                        ),
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent"
                  >
                    <Plus className="h-3 w-3" /> Add Bullet
                  </button>
                </div>
                {exp.responsibilities.map((r, rIdx) => (
                  <div key={rIdx} className="flex gap-2">
                    <input
                      className={inputCls}
                      value={r[edLang]}
                      onChange={(e) =>
                        onChange({
                          ...draft,
                          experiences: draft.experiences.map((x, i) =>
                            i === idx
                              ? {
                                  ...x,
                                  responsibilities: x.responsibilities.map((rx, ri) =>
                                    ri === rIdx ? updateLocalized(rx, e.target.value) : rx
                                  ),
                                }
                              : x
                          ),
                        })
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...draft,
                          experiences: draft.experiences.map((x, i) =>
                            i === idx
                              ? { ...x, responsibilities: x.responsibilities.filter((_, ri) => ri !== rIdx) }
                              : x
                          ),
                        })
                      }
                      className="rounded-lg p-1.5 text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <MediaGalleryField
                label="Experience Photos"
                photos={exp.photos ?? []}
                defaultAspectRatio="16/10"
                category="experience"
                baseLabel={exp.company}
                onChange={(photos) =>
                  onChange({
                    ...draft,
                    experiences: draft.experiences.map((x, i) =>
                      i === idx ? { ...x, photos } : x
                    ),
                  })
                }
                onOpenPicker={onOpenPicker}
                onDirectUpload={onDirectUpload}
              />
            </div>
          ))}
        </div>
      )}

      {/* Group 7: Organizations (Multi-Photo 5s AutoSwitch) */}
      {group === 'organizations' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              const item: OrganizationItem = {
                id: `org-${Date.now()}`,
                name: 'New Organization',
                role: { en: 'Role', id: 'Jabatan' },
                period: { en: '2025', id: '2025' },
                location: 'Semarang, Indonesia',
                summary: emptyLoc(),
                achievement: emptyLoc(),
                photos: [emptySlot('Org Photo 1', '4/3')],
              };
              onChange({ ...draft, organizations: [...draft.organizations, item] });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Organization
          </button>

          {draft.organizations.map((org, idx) => (
            <div key={org.id} className="space-y-3 rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-ink">{org.name}</span>
                {renderReorderBtns(
                  idx,
                  draft.organizations.length,
                  (d) => onChange({ ...draft, organizations: swap(draft.organizations, idx, d) }),
                  () =>
                    onChange({
                      ...draft,
                      organizations: draft.organizations.filter((_, i) => i !== idx),
                    })
                )}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  className={inputCls}
                  value={org.name}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      organizations: draft.organizations.map((x, i) =>
                        i === idx ? { ...x, name: e.target.value } : x
                      ),
                    })
                  }
                />
                <input
                  className={inputCls}
                  value={org.role[edLang]}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      organizations: draft.organizations.map((x, i) =>
                        i === idx ? { ...x, role: updateLocalized(x.role, e.target.value) } : x
                      ),
                    })
                  }
                />
                <input
                  className={inputCls}
                  value={org.period[edLang]}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      organizations: draft.organizations.map((x, i) =>
                        i === idx ? { ...x, period: updateLocalized(x.period, e.target.value) } : x
                      ),
                    })
                  }
                />
              </div>
              <textarea
                rows={2}
                className={inputCls}
                value={org.summary[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    organizations: draft.organizations.map((x, i) =>
                      i === idx ? { ...x, summary: updateLocalized(x.summary, e.target.value) } : x
                    ),
                  })
                }
              />

              <MediaGalleryField
                label="Organization Photos"
                photos={org.photos}
                defaultAspectRatio="4/3"
                category="organizations"
                baseLabel={org.name}
                onChange={(photos) =>
                  onChange({
                    ...draft,
                    organizations: draft.organizations.map((x, i) =>
                      i === idx ? { ...x, photos } : x
                    ),
                  })
                }
                onOpenPicker={onOpenPicker}
                onDirectUpload={onDirectUpload}
              />
            </div>
          ))}
        </div>
      )}

      {/* Group 8: Trainings (Multi-Photo 5s AutoSwitch) */}
      {group === 'trainings' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              const item: TrainingItem = {
                id: `tr-${Date.now()}`,
                title: 'New Training',
                issuer: 'Issuer',
                year: '2026',
                focus: emptyLoc(),
                photos: [emptySlot('Training Cert', '16/10')],
              };
              onChange({ ...draft, trainings: [item, ...draft.trainings] });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Training
          </button>

          {draft.trainings.map((tr, idx) => (
            <div key={tr.id} className="space-y-3 rounded-2xl border border-line bg-surface p-5">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_80px_auto]">
                <input
                  className={inputCls}
                  value={tr.title}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      trainings: draft.trainings.map((x, i) =>
                        i === idx ? { ...x, title: e.target.value } : x
                      ),
                    })
                  }
                  placeholder="Title"
                />
                <input
                  className={inputCls}
                  value={tr.issuer}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      trainings: draft.trainings.map((x, i) =>
                        i === idx ? { ...x, issuer: e.target.value } : x
                      ),
                    })
                  }
                  placeholder="Issuer"
                />
                <input
                  className={`${inputCls} font-mono`}
                  value={tr.year}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      trainings: draft.trainings.map((x, i) =>
                        i === idx ? { ...x, year: e.target.value } : x
                      ),
                    })
                  }
                />
                {renderReorderBtns(
                  idx,
                  draft.trainings.length,
                  (d) => onChange({ ...draft, trainings: swap(draft.trainings, idx, d) }),
                  () =>
                    onChange({
                      ...draft,
                      trainings: draft.trainings.filter((_, i) => i !== idx),
                    })
                )}
              </div>
              <input
                className={inputCls}
                value={tr.focus[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    trainings: draft.trainings.map((x, i) =>
                      i === idx ? { ...x, focus: updateLocalized(x.focus, e.target.value) } : x
                    ),
                  })
                }
                placeholder={`Focus (${edLang.toUpperCase()})`}
              />
              <MediaGalleryField
                label="Training Certificates / Photos"
                photos={tr.photos ?? []}
                defaultAspectRatio="16/10"
                category="trainings"
                baseLabel={tr.title}
                onChange={(photos) =>
                  onChange({
                    ...draft,
                    trainings: draft.trainings.map((x, i) =>
                      i === idx ? { ...x, photos } : x
                    ),
                  })
                }
                onOpenPicker={onOpenPicker}
                onDirectUpload={onDirectUpload}
              />
            </div>
          ))}
        </div>
      )}

      {/* Group 9: Awards (Collage + Individual Multi-Photo 5s AutoSwitch) */}
      {group === 'awards' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="mb-3 text-sm font-bold text-ink">Awards Section Main Collage</h3>
            <MediaGalleryField
              label="Awards Collage Photos"
              photos={[draft.awardsCollage, ...(draft.awardsCollageGallery ?? [])]}
              defaultAspectRatio="4/5"
              category="awards"
              baseLabel="Awards Collage"
              onChange={(nextList) => {
                const { cover, gallery } = splitCoverAndGallery(
                  nextList,
                  'Awards & Certificates Collage',
                  '4/5'
                );
                onChange({ ...draft, awardsCollage: cover, awardsCollageGallery: gallery });
              }}
              onOpenPicker={onOpenPicker}
              onDirectUpload={onDirectUpload}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              const item: AwardItem = {
                id: `aw-${Date.now()}`,
                title: { en: 'New Award', id: 'Penghargaan Baru' },
                event: 'Event Name',
                year: '2026',
                tier: 'national',
                photos: [],
              };
              onChange({ ...draft, awards: [item, ...draft.awards] });
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Award
          </button>

          {draft.awards.map((aw, idx) => (
            <div key={aw.id} className="space-y-3 rounded-2xl border border-line bg-surface p-4">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.4fr_1fr_76px_120px_auto]">
                <input
                  className={inputCls}
                  value={aw.title[edLang]}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      awards: draft.awards.map((x, i) =>
                        i === idx ? { ...x, title: updateLocalized(x.title, e.target.value) } : x
                      ),
                    })
                  }
                />
                <input
                  className={inputCls}
                  value={aw.event}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      awards: draft.awards.map((x, i) =>
                        i === idx ? { ...x, event: e.target.value } : x
                      ),
                    })
                  }
                />
                <input
                  className={`${inputCls} font-mono`}
                  value={aw.year}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      awards: draft.awards.map((x, i) =>
                        i === idx ? { ...x, year: e.target.value } : x
                      ),
                    })
                  }
                />
                <select
                  className={inputCls}
                  value={aw.tier}
                  onChange={(e) =>
                    onChange({
                      ...draft,
                      awards: draft.awards.map((x, i) =>
                        i === idx
                          ? { ...x, tier: e.target.value as 'international' | 'national' }
                          : x
                      ),
                    })
                  }
                >
                  <option value="national">national</option>
                  <option value="international">international</option>
                </select>
                {renderReorderBtns(
                  idx,
                  draft.awards.length,
                  (d) => onChange({ ...draft, awards: swap(draft.awards, idx, d) }),
                  () => onChange({ ...draft, awards: draft.awards.filter((_, i) => i !== idx) })
                )}
              </div>

              <MediaGalleryField
                label="Award Photos / Certificates (opsional)"
                photos={aw.photos ?? []}
                defaultAspectRatio="4/3"
                category="awards"
                baseLabel={aw.title.en}
                onChange={(photos) =>
                  onChange({
                    ...draft,
                    awards: draft.awards.map((x, i) => (i === idx ? { ...x, photos } : x)),
                  })
                }
                onOpenPicker={onOpenPicker}
                onDirectUpload={onDirectUpload}
              />
            </div>
          ))}
        </div>
      )}

      {/* Group 10: Contact */}
      {group === 'contact' && (
        <div className="space-y-4 rounded-2xl border border-line bg-surface p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className={labelCls}>Headline Lead ({edLang.toUpperCase()})</label>
              <input
                className={inputCls}
                value={draft.contact.headlineLead[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    contact: {
                      ...draft.contact,
                      headlineLead: updateLocalized(draft.contact.headlineLead, e.target.value),
                    },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Headline Accent ({edLang.toUpperCase()})</label>
              <input
                className={inputCls}
                value={draft.contact.headlineAccent[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    contact: {
                      ...draft.contact,
                      headlineAccent: updateLocalized(draft.contact.headlineAccent, e.target.value),
                    },
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Headline End ({edLang.toUpperCase()})</label>
              <input
                className={inputCls}
                value={draft.contact.headlineEnd[edLang]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    contact: {
                      ...draft.contact,
                      headlineEnd: updateLocalized(draft.contact.headlineEnd, e.target.value),
                    },
                  })
                }
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Primary Description ({edLang.toUpperCase()})</label>
            <input
              className={inputCls}
              value={draft.contact.description[edLang]}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contact: {
                    ...draft.contact,
                    description: updateLocalized(draft.contact.description, e.target.value),
                  },
                })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Secondary Description ({edLang.toUpperCase()})</label>
            <textarea
              rows={2}
              className={inputCls}
              value={draft.contact.secondary[edLang]}
              onChange={(e) =>
                onChange({
                  ...draft,
                  contact: {
                    ...draft.contact,
                    secondary: updateLocalized(draft.contact.secondary, e.target.value),
                  },
                })
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
