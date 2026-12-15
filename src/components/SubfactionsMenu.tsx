import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { usePageFlip } from './DiagonalTransition';

export interface SubfactionNavItem {
  path: string;
  label: string;
  colorClass: string;
}

export const SUBFACTIONS: SubfactionNavItem[] = [
  {
    path: '/subfactions/ambrose',
    label: 'Ambrose Restaurants',
    colorClass: 'text-amber-300 hover:text-amber-200',
  },
  {
    path: '/subfactions/angus',
    label: 'ANGUS Corporation',
    colorClass: 'text-red-300 hover:text-red-200',
  },
  {
    path: '/subfactions/asc',
    label: 'Apex Stellar Control',
    colorClass: 'text-purple-300 hover:text-purple-200',
  },
  {
    path: '/subfactions/awcy',
    label: 'Are We Cool Yet?',
    colorClass: 'text-red-400 hover:text-red-300',
  },
  {
    path: '/subfactions/conas',
    label: 'CONAS',
    colorClass: 'text-sky-300 hover:text-sky-200',
  },
  {
    path: '/subfactions/furoshiwa',
    label: 'Furoshiwa Inc.',
    colorClass: 'text-slate-200 hover:text-white',
  },
  {
    path: '/subfactions/ungoc',
    label: 'Global Occult Coalition',
    colorClass: 'text-blue-300 hover:text-blue-200',
  },
  {
    path: '/subfactions/gcf',
    label: 'Grand Cicada Front',
    colorClass: 'text-emerald-300 hover:text-emerald-200',
  },
  {
    path: '/subfactions/iota-4',
    label: 'Iota-4 “Veilrunners”',
    colorClass: 'text-violet-300 hover:text-violet-200',
  },
  {
    path: '/subfactions/owl',
    label: 'Order of the White Lotus',
    colorClass: 'text-zinc-200 hover:text-white',
  },
  {
    path: '/subfactions/ross',
    label: 'Ross & Co.',
    colorClass: 'text-amber-200 hover:text-amber-100',
  },
  {
    path: '/subfactions/sota',
    label: 'The Sons of The Allfather',
    colorClass: 'text-orange-300 hover:text-orange-200',
  },
  {
    path: '/subfactions/virux',
    label: 'Virux Corporation',
    colorClass: 'text-cyan-300 hover:text-cyan-200',
  },
];

interface SubfactionsMenuProps {
  currentPath?: string;
  onOpen?: () => void;
}

export function SubfactionsMenu({ currentPath, onOpen }: SubfactionsMenuProps) {
  const { flipTo } = usePageFlip();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() =>
          setOpen((v) => {
            const next = !v;
            if (next && onOpen) onOpen();
            return next;
          })
        }
        aria-expanded={open}
        className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
      >
        Subfactions
        <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
      </button>

      {open ? (
        <div
          className={`absolute top-full left-1/2 mt-2.5 -translate-x-1/2 rounded-2xl border border-white/15 bg-[#0f1014]/95 p-2 shadow-2xl backdrop-blur-xl ${
            SUBFACTIONS.length > 6 ? 'grid w-[440px] grid-cols-2 gap-1' : 'w-64'
          }`}
        >
          {SUBFACTIONS.map((item) => {
            const active = currentPath === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  setOpen(false);
                  if (!active) flipTo(item.path);
                }}
                className={`block w-full rounded-xl px-3 py-2 text-left text-xs transition ${
                  active
                    ? 'bg-white/15 font-semibold text-white'
                    : `${item.colorClass} hover:bg-white/10`
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
