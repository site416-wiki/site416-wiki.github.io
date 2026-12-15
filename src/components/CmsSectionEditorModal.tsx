import { useState } from 'react';
import { Plus, Trash2, Upload, X } from 'lucide-react';
import type { CmsCustomSection, CmsSectionType } from '../types/cms';
import { mirrorExternalImageUrl, uploadCmsImage } from '../lib/cmsStore';

const SECTION_TYPES: Array<{ type: CmsSectionType; label: string; desc: string }> = [
  { type: 'rich-text', label: 'Rich Text / Lore', desc: 'Heading, paragraphs, and optional quote' },
  { type: 'split-media', label: 'Image + Text Split', desc: 'Two-column layout with uploaded image' },
  { type: 'gallery', label: 'Image Gallery', desc: 'Multi-column photo grid with captions' },
  { type: 'divisions', label: 'Divisions / Units', desc: 'Borderless two-column unit breakdown' },
  { type: 'ledger', label: 'Rules / Key-Value Ledger', desc: 'Clean divider rows for rules or facts' },
  { type: 'table', label: 'Data Table', desc: 'Custom columns and rows (ranks, clearances)' },
  { type: 'cta-links', label: 'Links & Buttons Bar', desc: 'Discord invites, forms, and handbooks' },
  { type: 'callout', label: 'Notice / Directive', desc: 'Left-accented notice or announcement' },
];

interface CmsSectionEditorModalProps {
  route: string;
  initial?: CmsCustomSection | null;
  onSave: (section: CmsCustomSection) => void;
  onClose: () => void;
}

export function CmsSectionEditorModal({
  route,
  initial,
  onSave,
  onClose,
}: CmsSectionEditorModalProps) {
  const [section, setSection] = useState<CmsCustomSection>(
    initial ?? {
      id: `sec-${Date.now().toString(36)}`,
      type: 'rich-text',
      placement: 'append',
      heading: '',
      body: '',
      quote: '',
      imageUrl: '',
      imageAlt: '',
      imageSide: 'right',
      items: [
        { title: 'Item Title', subtitle: '', description: 'Description text...', imageUrl: '', href: '' },
      ],
      columns: ['Column 1', 'Column 2'],
      rows: [['Value 1', 'Value 2']],
    }
  );
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File, onUrl: (url: string) => void) => {
    setUploading(true);
    try {
      const url = await uploadCmsImage(file, route);
      onUrl(url);
    } finally {
      setUploading(false);
    }
  };

  const usesItems =
    section.type === 'gallery' ||
    section.type === 'divisions' ||
    section.type === 'ledger' ||
    section.type === 'cta-links';

  const usesBody =
    section.type === 'rich-text' ||
    section.type === 'split-media' ||
    section.type === 'cta-links' ||
    section.type === 'callout';

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={initial ? 'Edit Custom Section' : 'Add Custom Section'}
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#121214] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h3 className="text-base font-semibold">
            {initial ? 'Edit Custom Section' : 'Add Custom Section'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-sm">
          {/* Block Type Selector */}
          <div>
            <label className="mb-2 block text-xs font-semibold tracking-wider text-white/60 uppercase">
              Section Type
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SECTION_TYPES.map((st) => (
                <button
                  key={st.type}
                  type="button"
                  onClick={() => setSection((s) => ({ ...s, type: st.type }))}
                  className={`rounded-2xl border p-2.5 text-left transition ${
                    section.type === st.type
                      ? 'border-white bg-[#efefef] text-[#0b0b0c]'
                      : 'border-white/10 bg-[#1a1a1d] text-white/70 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-semibold">{st.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Heading */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-white/70">
              Section Heading
            </label>
            <input
              type="text"
              value={section.heading}
              onChange={(e) => setSection((s) => ({ ...s, heading: e.target.value }))}
              placeholder="e.g. Field Operations, Leadership, New Division"
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-white outline-none focus:border-amber-400/70"
            />
          </div>

          {/* Body Text */}
          {usesBody ? (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-white/70">
                Body Text (separate paragraphs with a blank line)
              </label>
              <textarea
                rows={4}
                value={section.body || ''}
                onChange={(e) => setSection((s) => ({ ...s, body: e.target.value }))}
                placeholder="Write paragraphs here..."
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-white outline-none focus:border-amber-400/70"
              />
            </div>
          ) : null}

          {/* Quote */}
          {section.type === 'rich-text' || section.type === 'split-media' ? (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-white/70">
                Optional Quote / Motto
              </label>
              <input
                type="text"
                value={section.quote || ''}
                onChange={(e) => setSection((s) => ({ ...s, quote: e.target.value }))}
                placeholder="Optional italic quote..."
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-white outline-none focus:border-amber-400/70"
              />
            </div>
          ) : null}

          {/* Split Media Image */}
          {section.type === 'split-media' ? (
            <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-white/75">Section Image</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSection((s) => ({
                        ...s,
                        imageSide: s.imageSide === 'left' ? 'right' : 'left',
                      }))
                    }
                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white/80 hover:bg-white/10"
                  >
                    Side: {section.imageSide === 'left' ? 'Left' : 'Right'}
                  </button>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-medium text-amber-200 hover:bg-amber-400/25">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {uploading ? 'Uploading...' : 'Upload Image'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          void handleUpload(f, (url) =>
                            setSection((s) => ({ ...s, imageUrl: url }))
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
              <input
                type="text"
                value={section.imageUrl || ''}
                onChange={(e) => setSection((s) => ({ ...s, imageUrl: e.target.value }))}
                placeholder="Or paste image URL..."
                className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white outline-none"
              />
              {section.imageUrl ? (
                <img
                  src={section.imageUrl}
                  alt=""
                  className="max-h-40 rounded-lg border border-white/10 object-cover"
                />
              ) : null}
            </div>
          ) : null}

          {/* Repeatable Items (Gallery, Divisions, Ledger, CTA Links) */}
          {usesItems ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-white/70">Items</label>
                <button
                  type="button"
                  onClick={() =>
                    setSection((s) => ({
                      ...s,
                      items: [
                        ...(s.items ?? []),
                        { title: '', subtitle: '', description: '', imageUrl: '', href: '' },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white/85 hover:bg-white/10"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add Item
                </button>
              </div>

              {(section.items ?? []).map((item, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        setSection((s) => {
                          const items = [...(s.items ?? [])];
                          items[idx] = { ...items[idx], title: e.target.value };
                          return { ...s, items };
                        })
                      }
                      placeholder="Title / Label"
                      className="flex-1 rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setSection((s) => ({
                          ...s,
                          items: (s.items ?? []).filter((_, i) => i !== idx),
                        }))
                      }
                      className="rounded-lg p-1.5 text-red-300 hover:bg-red-500/15"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {section.type === 'divisions' ? (
                    <input
                      type="text"
                      value={item.subtitle || ''}
                      onChange={(e) =>
                        setSection((s) => {
                          const items = [...(s.items ?? [])];
                          items[idx] = { ...items[idx], subtitle: e.target.value };
                          return { ...s, items };
                        })
                      }
                      placeholder="Role / Subtitle (optional)"
                      className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white outline-none"
                    />
                  ) : null}

                  {section.type === 'cta-links' ? (
                    <input
                      type="url"
                      value={item.href || ''}
                      onChange={(e) =>
                        setSection((s) => {
                          const items = [...(s.items ?? [])];
                          items[idx] = { ...items[idx], href: e.target.value };
                          return { ...s, items };
                        })
                      }
                      placeholder="https://discord.gg/..."
                      className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white outline-none"
                    />
                  ) : (
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) =>
                        setSection((s) => {
                          const items = [...(s.items ?? [])];
                          items[idx] = { ...items[idx], description: e.target.value };
                          return { ...s, items };
                        })
                      }
                      placeholder="Description..."
                      className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white outline-none"
                    />
                  )}

                  {section.type === 'gallery' ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item.imageUrl || ''}
                        onChange={(e) =>
                          setSection((s) => {
                            const items = [...(s.items ?? [])];
                            items[idx] = { ...items[idx], imageUrl: e.target.value };
                            return { ...s, items };
                          })
                        }
                        placeholder="Image URL..."
                        className="flex-1 rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white outline-none"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-400/15 px-2.5 py-1.5 text-xs text-amber-200 hover:bg-amber-400/25">
                        <Upload className="h-3 w-3" aria-hidden="true" />
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              void handleUpload(f, (url) =>
                                setSection((s) => {
                                  const items = [...(s.items ?? [])];
                                  items[idx] = { ...items[idx], imageUrl: url };
                                  return { ...s, items };
                                })
                              );
                            }
                          }}
                        />
                      </label>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}

          {/* Table Editor */}
          {section.type === 'table' ? (
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-white/70">
                  Columns (comma separated)
                </label>
                <input
                  type="text"
                  value={(section.columns ?? []).join(', ')}
                  onChange={(e) => {
                    const cols = e.target.value.split(',').map((c) => c.trim());
                    setSection((s) => ({ ...s, columns: cols }));
                  }}
                  className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-white/70">
                  Rows (one row per line, separate cells with |)
                </label>
                <textarea
                  rows={5}
                  value={(section.rows ?? []).map((r) => r.join(' | ')).join('\n')}
                  onChange={(e) => {
                    const rows = e.target.value
                      .split('\n')
                      .filter((l) => l.trim().length > 0)
                      .map((l) => l.split('|').map((c) => c.trim()));
                    setSection((s) => ({ ...s, rows }));
                  }}
                  className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-xs text-white outline-none"
                />
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-white/10 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={uploading}
            onClick={async () => {
              setUploading(true);
              try {
                const next = { ...section };
                if (next.imageUrl && /^https?:\/\//i.test(next.imageUrl)) {
                  const res = await mirrorExternalImageUrl(next.imageUrl, route);
                  next.imageUrl = res.url;
                }
                if (next.items && next.items.length > 0) {
                  next.items = await Promise.all(
                    next.items.map(async (it) => {
                      if (it.imageUrl && /^https?:\/\//i.test(it.imageUrl)) {
                        const res = await mirrorExternalImageUrl(it.imageUrl, route);
                        return { ...it, imageUrl: res.url };
                      }
                      return it;
                    })
                  );
                }
                onSave(next);
              } finally {
                setUploading(false);
              }
            }}
            className="rounded-full bg-[#efefef] px-5 py-2 text-xs font-semibold text-[#0b0b0c] transition hover:bg-white disabled:opacity-50"
          >
            {uploading ? 'Mirroring Images...' : initial ? 'Update Section' : 'Insert Section'}
          </button>
        </div>
      </div>
    </div>
  );
}
