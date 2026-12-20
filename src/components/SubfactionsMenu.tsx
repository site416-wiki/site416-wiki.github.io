import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { usePageFlip } from './DiagonalTransition';
import { useCms } from './CmsProvider';

export interface SubfactionNavItem {
  path: string;
  label: string;
  logo: string;
  colorClass: string;
}

export const SUBFACTIONS: SubfactionNavItem[] = [
  {
    path: '/subfactions/ambrose',
    label: 'Ambrose Restaurants',
    logo: '/images/ambrose-logo.png',
    colorClass: 'text-amber-300 hover:text-amber-200',
  },
  {
    path: '/subfactions/angus',
    label: 'ANGUS Corporation',
    logo: '/images/angus-logo.png',
    colorClass: 'text-red-300 hover:text-red-200',
  },
  {
    path: '/subfactions/asc',
    label: 'Apex Stellar Control',
    logo: '/images/asc-logo.png',
    colorClass: 'text-purple-300 hover:text-purple-200',
  },
  {
    path: '/subfactions/awcy',
    label: 'Are We Cool Yet?',
    logo: '/images/awcy-logo.png',
    colorClass: 'text-red-400 hover:text-red-300',
  },
  {
    path: '/subfactions/cotsk',
    label: 'Children of the Scarlet King',
    logo: '/images/cotsk-logo.png',
    colorClass: 'text-red-400 hover:text-red-300',
  },
  {
    path: '/subfactions/conas',
    label: 'CONAS',
    logo: '/images/conas-logo.png',
    colorClass: 'text-sky-300 hover:text-sky-200',
  },
  {
    path: '/subfactions/furoshiwa',
    label: 'Furoshiwa Inc.',
    logo: '/images/furoshiwa-logo.png',
    colorClass: 'text-slate-200 hover:text-white',
  },
  {
    path: '/subfactions/ungoc',
    label: 'Global Occult Coalition',
    logo: '/images/ungoc-logo.png',
    colorClass: 'text-blue-300 hover:text-blue-200',
  },
  {
    path: '/subfactions/gcf',
    label: 'Grand Cicada Front',
    logo: '/images/gcf-logo.png',
    colorClass: 'text-emerald-300 hover:text-emerald-200',
  },
  {
    path: '/subfactions/gru-p',
    label: 'GRU Division “P”',
    logo: '/images/grup-logo.png',
    colorClass: 'text-amber-300 hover:text-amber-200',
  },
  {
    path: '/subfactions/iota-4',
    label: 'Iota-4 “Veilrunners”',
    logo: '/images/iota4-logo.png',
    colorClass: 'text-violet-300 hover:text-violet-200',
  },
  {
    path: '/subfactions/owl',
    label: 'Order of the White Lotus',
    logo: '/images/owl-logo.png',
    colorClass: 'text-zinc-200 hover:text-white',
  },
  {
    path: '/subfactions/ordo-divinus',
    label: 'Ordo Divinus',
    logo: '/images/ordo-logo.png',
    colorClass: 'text-purple-300 hover:text-purple-200',
  },
  {
    path: '/subfactions/rho-12',
    label: 'Rho-12 “The Grace”',
    logo: '/images/rho12-logo.png',
    colorClass: 'text-amber-300 hover:text-amber-200',
  },
  {
    path: '/subfactions/ross',
    label: 'Ross & Co.',
    logo: '/images/ross-logo.png',
    colorClass: 'text-amber-200 hover:text-amber-100',
  },
  {
    path: '/subfactions/serpents-hand',
    label: 'The Serpent’s Hand',
    logo: '/images/tsh-logo.png',
    colorClass: 'text-emerald-300 hover:text-emerald-200',
  },
  {
    path: '/subfactions/sota',
    label: 'The Sons of The Allfather',
    logo: '/images/sota-logo.png',
    colorClass: 'text-orange-300 hover:text-orange-200',
  },
  {
    path: '/subfactions/virux',
    label: 'Virux Corporation',
    logo: '/images/virux-logo.png',
    colorClass: 'text-cyan-300 hover:text-cyan-200',
  },
];

interface SubfactionsMenuProps {
  currentPath?: string;
  onOpen?: () => void;
}

export function SubfactionsMenu({ currentPath, onOpen }: SubfactionsMenuProps) {
  const { flipTo } = usePageFlip();
  const { customPages } = useCms();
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

  const dynamicItems: SubfactionNavItem[] = customPages
    .filter((p) => p.category === 'subfaction' || p.category === 'custom')
    .filter((p) => !SUBFACTIONS.some((s) => s.path === p.route))
    .map((p) => ({
      path: p.route,
      label: p.title || p.route,
      logo: p.logo_url || '/images/ec-official-seal.png',
      colorClass: 'text-white/85 hover:text-white',
    }));

  const allItems = [...SUBFACTIONS, ...dynamicItems].sort((a, b) =>
    a.label.localeCompare(b.label)
  );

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
          className={`absolute top-full left-1/2 mt-2.5 -translate-x-1/2 rounded-2xl border border-white/15 bg-[#0f1014]/95 p-2.5 shadow-2xl backdrop-blur-xl ${
            allItems.length > 10
              ? 'grid w-[700px] max-w-[94vw] grid-cols-2 gap-1 sm:grid-cols-3'
              : allItems.length > 6
                ? 'grid w-[490px] max-w-[92vw] grid-cols-2 gap-1'
                : 'w-64'
          }`}
        >
          {allItems.map((item) => {
            const active = currentPath === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  setOpen(false);
                  if (!active) flipTo(item.path);
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                  active
                    ? 'bg-white/15 font-semibold text-white'
                    : `${item.colorClass} hover:bg-white/10`
                }`}
              >
                <img
                  src={item.logo}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0 rounded-sm object-contain"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
