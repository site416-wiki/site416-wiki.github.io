import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface MonotoneSelectOption {
  value: string;
  label: string;
}

interface MonotoneSelectProps {
  value: string;
  options: MonotoneSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function MonotoneSelect({
  value,
  options,
  onChange,
  placeholder = 'Select...',
  className = '',
}: MonotoneSelectProps) {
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

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 rounded-full border border-white/[0.08] bg-[#1e1e22] px-4 py-2 text-left text-xs text-white transition hover:border-white/20 focus-visible:border-white/30 focus-visible:outline-none"
      >
        <span className="truncate">{selected?.label ?? placeholder}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-white/60 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="listbox"
          className="absolute right-0 left-0 z-[160] mt-1.5 max-h-56 overflow-y-auto rounded-2xl border border-white/12 bg-[#161619] p-1.5 shadow-2xl"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                  active
                    ? 'bg-white/14 font-semibold text-white'
                    : 'text-white/75 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {active ? <Check className="h-3.5 w-3.5 shrink-0 text-white" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
