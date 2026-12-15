import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { usePageFlip } from './DiagonalTransition';

export interface DepartmentNavItem {
  path: string;
  label: string;
  logo: string;
  colorClass: string;
  activeClass: string;
}

export const CORE_DEPARTMENTS: DepartmentNavItem[] = [
  {
    path: '/ami',
    label: 'Archangel Medical Institute',
    logo: '/images/ami-logo.png',
    colorClass: 'text-violet-300 hover:bg-white/10 hover:text-violet-200',
    activeClass: 'bg-violet-400/20 font-semibold text-violet-200',
  },
  {
    path: '/cdrp',
    label: 'Class-D Reform Programme',
    logo: '/images/cdrp-logo.png',
    colorClass: 'text-amber-300 hover:bg-white/10 hover:text-amber-200',
    activeClass: 'bg-amber-500/15 font-semibold text-amber-200',
  },
  {
    path: '/dri',
    label: 'Develon Research Institute',
    logo: '/images/dri-logo.png',
    colorClass: 'text-emerald-300 hover:bg-white/10 hover:text-emerald-200',
    activeClass: 'bg-emerald-500/15 font-semibold text-emerald-200',
  },
  {
    path: '/et',
    label: 'Engineering & Technical',
    logo: '/images/et-logo.png',
    colorClass: 'text-yellow-300 hover:bg-white/10 hover:text-yellow-200',
    activeClass: 'bg-yellow-400/15 font-semibold text-yellow-200',
  },
  {
    path: '/ec',
    label: 'Ethics Committee',
    logo: '/images/ec-logo.png',
    colorClass: 'text-white/85 hover:bg-white/10 hover:text-white',
    activeClass: 'bg-white/15 font-semibold text-white',
  },
  {
    path: '/ettra',
    label: 'ETTRA',
    logo: '/images/ettra-logo.png',
    colorClass: 'text-orange-300 hover:bg-white/10 hover:text-orange-200',
    activeClass: 'bg-orange-500/20 font-semibold text-orange-200',
  },
  {
    path: '/ica',
    label: 'Internal Compliance Authority',
    logo: '/images/ica-logo.png',
    colorClass: 'text-red-300 hover:bg-white/10 hover:text-red-200',
    activeClass: 'bg-red-500/15 font-semibold text-red-200',
  },
  {
    path: '/ipb',
    label: 'Internal Press Bureau',
    logo: '/images/ipb-logo.png',
    colorClass: 'text-[#e85d42] hover:bg-white/10 hover:text-[#f3ece1]',
    activeClass: 'bg-[#e85d42]/20 font-semibold text-[#f3ece1]',
  },
  {
    path: '/mtf/lambda-88',
    label: 'λ-88 “The Bulwark”',
    logo: '/images/l88-logo.png',
    colorClass: 'text-amber-300 hover:bg-white/10 hover:text-amber-200',
    activeClass: 'bg-amber-500/20 font-semibold text-amber-200',
  },
  {
    path: '/nrc',
    label: 'Nordic Regional Command',
    logo: '/images/nrc-logo.png',
    colorClass: 'text-[#8cd8c7] hover:bg-white/10 hover:text-[#b2ece0]',
    activeClass: 'bg-[#58b8a4]/20 font-semibold text-[#b2ece0]',
  },
  {
    path: '/oota',
    label: 'Office of The Administrator',
    logo: '/images/tf416-logo.png',
    colorClass: 'text-white/80 hover:bg-white/10 hover:text-white',
    activeClass: 'bg-white/15 font-semibold text-white',
  },
  {
    path: '/raisa',
    label: 'RAISA',
    logo: '/images/raisa-logo.png',
    colorClass: 'text-[#e8e4d5] hover:bg-white/10 hover:text-white',
    activeClass: 'bg-white/15 font-semibold text-white',
  },
  {
    path: '/ssf',
    label: 'Site Security Force',
    logo: '/images/ssf-logo.png',
    colorClass: 'text-blue-300 hover:bg-white/10 hover:text-blue-200',
    activeClass: 'bg-blue-500/20 font-semibold text-blue-200',
  },
  {
    path: '/mtf/zulu-9',
    label: 'Zulu-9 “Pax Praetoriana”',
    logo: '/images/zulu9-logo.png',
    colorClass: 'text-[#d4c5a9] hover:bg-white/10 hover:text-white',
    activeClass: 'bg-[#d4c5a9]/20 font-semibold text-white',
  },
];

interface DepartmentsDropdownProps {
  currentPath?: string;
  surfaceClass?: string;
  onOpen?: () => void;
}

export function DepartmentsDropdown({
  currentPath,
  surfaceClass = 'border-white/15 bg-[#0f1014]/95',
  onOpen,
}: DepartmentsDropdownProps) {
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
          setOpen((o) => {
            const next = !o;
            if (next && onOpen) onOpen();
            return next;
          })
        }
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
      >
        Departments
        <ChevronDown className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
      </button>

      {open ? (
        <div
          role="menu"
          className={`absolute top-full left-1/2 mt-2.5 grid w-[490px] max-w-[92vw] -translate-x-1/2 grid-cols-2 gap-1 rounded-2xl border p-2.5 shadow-2xl backdrop-blur-xl ${surfaceClass}`}
        >
          {CORE_DEPARTMENTS.map((dept) => {
            const isActive = currentPath === dept.path;
            return (
              <button
                key={dept.path}
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  if (!isActive) flipTo(dept.path);
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                  isActive ? dept.activeClass : dept.colorClass
                }`}
              >
                <img
                  src={dept.logo}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0 rounded-sm object-contain"
                />
                <span className="truncate">{dept.label}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
