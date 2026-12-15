import { ArrowDown, ArrowUp, ExternalLink, Pencil, Trash2 } from 'lucide-react';
import type { CmsCustomSection } from '../types/cms';
import { getPageTheme } from '../lib/pageThemes';

interface CmsSectionRendererProps {
  route: string;
  section: CmsCustomSection;
  editMode: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export function CmsSectionRenderer({
  route,
  section,
  editMode,
  canMoveUp,
  canMoveDown,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
}: CmsSectionRendererProps) {
  const theme = getPageTheme(route, section.themeOverride);
  const paragraphs = (section.body || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section
      data-cms-custom-section={section.id}
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
        fontFamily: theme.bodyFont,
        borderColor: theme.border,
      }}
      className={`relative border-t px-6 py-16 sm:px-10 ${
        editMode ? 'ring-1 ring-white/25 ring-inset' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl">
      {editMode ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 text-xs">
          <span className="font-mono text-white/60">
            CMS Section · {section.type}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onMoveUp}
              disabled={!canMoveUp}
              title="Move section up"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-white/80 transition hover:bg-white/15 disabled:opacity-30"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onMoveDown}
              disabled={!canMoveDown}
              title="Move section down"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-white/80 transition hover:bg-white/15 disabled:opacity-30"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex items-center gap-1 rounded-full bg-[#efefef] px-3 py-1 font-semibold text-[#0b0b0c] transition hover:bg-white"
            >
              <Pencil className="h-3 w-3" aria-hidden="true" />
              Edit
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-medium text-white/75 transition hover:bg-white/15 hover:text-white"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              Remove
            </button>
          </div>
        </div>
      ) : null}

      {section.heading ? (
        <h2
          style={{ fontFamily: theme.displayFont, color: theme.text }}
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          {section.heading}
        </h2>
      ) : null}

      {section.type === 'rich-text' ? (
        <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-relaxed opacity-85">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {section.quote ? (
            <blockquote className="mt-6 border-l-2 border-current/40 pl-5 text-lg italic opacity-90">
              “{section.quote}”
            </blockquote>
          ) : null}
        </div>
      ) : null}

      {section.type === 'split-media' ? (
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div
            className={`space-y-4 text-[15px] leading-relaxed opacity-85 lg:col-span-6 ${
              section.imageSide === 'left' ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {section.quote ? (
              <blockquote className="border-l-2 border-current/40 pl-4 italic opacity-90">
                “{section.quote}”
              </blockquote>
            ) : null}
          </div>
          <div
            className={`lg:col-span-6 ${
              section.imageSide === 'left' ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            {section.imageUrl ? (
              <img
                src={section.imageUrl}
                alt={section.imageAlt || section.heading}
                className="h-auto w-full rounded-lg border border-current/15 object-cover"
              />
            ) : null}
          </div>
        </div>
      ) : null}

      {section.type === 'gallery' ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(section.items ?? []).map((item, i) => (
            <figure key={i} className="space-y-2.5">
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title || section.heading}
                  className="aspect-video w-full rounded-lg border border-current/15 object-cover"
                />
              ) : null}
              {item.title ? (
                <figcaption className="text-sm font-semibold">{item.title}</figcaption>
              ) : null}
              {item.description ? (
                <p className="text-xs leading-relaxed opacity-75">{item.description}</p>
              ) : null}
            </figure>
          ))}
        </div>
      ) : null}

      {section.type === 'divisions' ? (
        <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {(section.items ?? []).map((item, i) => (
            <div key={i} className="border-l-2 border-current/30 pl-5">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              {item.subtitle ? (
                <p className="mt-0.5 text-xs font-medium tracking-wide uppercase opacity-65">
                  {item.subtitle}
                </p>
              ) : null}
              <p className="mt-2.5 text-sm leading-relaxed opacity-85">{item.description}</p>
            </div>
          ))}
        </div>
      ) : null}

      {section.type === 'ledger' ? (
        <div className="mt-6 divide-y divide-current/15 border-t border-current/15">
          {(section.items ?? []).map((item, i) => (
            <div key={i} className="grid gap-3 py-4 sm:grid-cols-12">
              <div className="font-semibold sm:col-span-4">{item.title}</div>
              <div className="text-sm leading-relaxed opacity-85 sm:col-span-8">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {section.type === 'table' ? (
        <div className="mt-6 overflow-x-auto border-t border-current/15">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-current/15 text-xs uppercase opacity-70">
                {(section.columns ?? []).map((col, i) => (
                  <th key={i} className="py-3 pr-6 font-semibold">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-current/10">
              {(section.rows ?? []).map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="py-3 pr-6 opacity-85">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {section.type === 'cta-links' ? (
        <div className="mt-6 space-y-5">
          {paragraphs.map((p, i) => (
            <p key={i} className="max-w-2xl text-sm leading-relaxed opacity-80">
              {p}
            </p>
          ))}
          <div className="flex flex-wrap gap-3">
            {(section.items ?? []).map((item, i) => (
              <a
                key={i}
                href={item.href || '#'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-current/25 bg-current/10 px-5 py-2.5 text-xs font-semibold transition hover:bg-current/20"
              >
                {item.title}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      ) : null}

      {section.type === 'callout' ? (
        <div
          style={{
            borderLeftColor: theme.accent,
            backgroundColor: theme.accentSoft,
          }}
          className="mt-6 border-l-2 py-4 pl-5 pr-4"
        >
          {paragraphs.map((p, i) => (
            <p key={i} className="text-sm leading-relaxed opacity-90">
              {p}
            </p>
          ))}
        </div>
      ) : null}
      </div>
    </section>
  );
}
