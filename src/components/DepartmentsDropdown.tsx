import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { usePageFlip } from './DiagonalTransition';

export interface DepartmentNavItem {
  path: string;
  label: string;
  logo: string;
  logoClass?: string;
}

export const CORE_DEPARTMENTS: DepartmentNavItem[] = [
  { path: '/ec', label: 'Ethics Committee', logo: './images/ec-logo.png' },
  { path: '/ica', label: 'Internal Compliance Authority', logo: './images/ica-logo.png' },
  { path: '/cdrp', label: 'Class-D Reform Programme', logo: './images/cdrp-logo.png' },
  { path: '/dri', label: 'Develon Research Institute', logo: './images/dri-logo.png' },
  { path: '/ami', label: 'Archangel Medical Institute', logo: './images/ami-logo.png' },
  { path: '/raisa', label: 'RAISA', logo: './images/raisa-logo.png' },
  { path: '/ipb', label: 'Internal Press Bureau', logo: './images/ipb-logo.png' },
  { path: '/ettra', label: 'ETTRA', logo: './images/ettra-logo.png' },
];

interface DepartmentsDropdownProps {
  currentPath: string;
  surfaceClass?: string;
  activeClass?: string;
  hoverClass?: string;
  buttonClass?: string;
}

export function DepartmentsDropdown({
  currentPath,
  surfaceClass = 'border-white/15 bg-[#0f1014]/95',
  activeClass = 'bg-white/12 text-white',
  hoverClass = 'text-white/75 hover:bg-white/10 hover:text-white',
  buttonClass = 'text-white/90 hover:text-white',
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
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`flex items-center gap-1 rounded-full px-1 py-0.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${buttonClass}`}
      >
        <span>Departments</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          className={`absolute left-0 top-full mt-3 w-72 rounded-2xl border p-2 shadow-2xl backdrop-blur-xl ${surfaceClass}`}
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
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition ${
                  isActive ? activeClass : hoverClass
                }`}
              >
                <img
                  src={dept.logo}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0 object-contain"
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
