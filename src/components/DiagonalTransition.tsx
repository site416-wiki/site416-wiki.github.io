import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface FlipContextValue {
  flipTo: (to: string) => void;
}

const FlipContext = createContext<FlipContextValue>({
  flipTo: () => {},
});

export function usePageFlip() {
  return useContext(FlipContext);
}

export function DiagonalTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [phase, setPhase] = useState<'idle' | 'cover' | 'reveal'>('idle');
  const [direction, setDirection] = useState<'forward' | 'reverse'>('forward');
  const [accentTone, setAccentTone] = useState<'teal' | 'crimson' | 'amber' | 'emerald' | 'violet' | 'vermilion' | 'orange' | 'fjord' | 'blue' | 'white'>('teal');

  // Smooth scrolling for in-page section links & cross-page hash anchors
  useEffect(() => {
    if (location.hash && !location.hash.startsWith('#/')) {
      const id = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }, 90);
      return () => window.clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href.startsWith('#/')) return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    };
    document.addEventListener('click', onAnchorClick);
    return () => document.removeEventListener('click', onAnchorClick);
  }, []);

  const flipTo = useCallback(
    (to: string) => {
      const norm = (p: string) => {
        const [pathPart, hashPart] = p.split('#');
        const cleanPath = pathPart.length > 1 ? pathPart.replace(/\/+$/, '') : pathPart || '/';
        return hashPart ? `${cleanPath}#${hashPart}` : cleanPath;
      };
      if (norm(to) === norm(location.pathname + location.hash) || phase !== 'idle') return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        navigate(to);
        return;
      }

      const goingToFad = to.includes('fad');
      const goingToIca = to.includes('ica');
      const goingToCdrp = to.includes('cdrp');
      const goingToTsb = to.includes('/cdrp/tsb');
      const goingToTpr = to.includes('/cdrp/tpr');
      const goingToDri = to.includes('dri');
      const goingToAmi = to.includes('ami');
      const goingToRaisa = to.includes('raisa');
      const goingToIpb = to.includes('ipb');
      const goingToEttra = to.includes('ettra');
      const goingToNrc = to.includes('nrc');
      const goingToOota = to.includes('oota');
      const goingToSsf = to.includes('ssf');
      const goingToMp = to.includes('/ssf/mp');
      const goingToL88 = to.includes('lambda-88');
      const goingToZ9 = to.includes('zulu-9');
      const goingToEt = to === '/et';
      const goingToIota4 = to.includes('iota-4');
      const goingToUngoc = to.includes('ungoc');
      const goingToAngus = to.includes('angus');
      const goingToAsc = to.includes('/subfactions/asc');
      const goingToConas = to.includes('/subfactions/conas');
      const goingToVirux = to.includes('/subfactions/virux');
      const goingToFuroshiwa = to.includes('/subfactions/furoshiwa');
      const goingToAmbrose = to.includes('/subfactions/ambrose');
      const goingToAwcy = to.includes('/subfactions/awcy');
      const goingToRoss = to.includes('/subfactions/ross');
      const goingToGcf = to.includes('/subfactions/gcf');
      const goingToOwl = to.includes('/subfactions/owl');
      const goingToSota = to.includes('/subfactions/sota');
      const goingToCotsk = to.includes('/subfactions/cotsk');
      const goingToOrdo = to.includes('/subfactions/ordo-divinus');
      const goingToGrup = to.includes('/subfactions/gru-p');
      const goingToRho12 = to.includes('/subfactions/rho-12');
      const goingToTsh = to.includes('/subfactions/serpents-hand');
      setDirection(
        goingToFad ||
          goingToIca ||
          goingToCdrp ||
          goingToDri ||
          goingToAmi ||
          goingToRaisa ||
          goingToIpb ||
          goingToEttra ||
          goingToNrc ||
          goingToOota ||
          goingToSsf ||
          goingToL88 ||
          goingToZ9 ||
          goingToEt ||
          goingToIota4 ||
          goingToUngoc ||
          goingToAngus ||
          goingToAsc ||
          goingToConas ||
          goingToVirux ||
          goingToFuroshiwa ||
          goingToAmbrose ||
          goingToAwcy ||
          goingToRoss ||
          goingToGcf ||
          goingToOwl ||
          goingToSota ||
          goingToCotsk ||
          goingToOrdo ||
          goingToGrup ||
          goingToRho12 ||
          goingToTsh
          ? 'forward'
          : 'reverse'
      );
      setAccentTone(
        goingToFad || goingToVirux
          ? 'teal'
          : goingToIca || goingToAngus || goingToAwcy || goingToCotsk || goingToGrup
            ? 'crimson'
            : goingToTsb
              ? 'blue'
              : goingToTpr
                ? 'white'
                : goingToCdrp || goingToMp || goingToL88 || goingToEt || goingToAmbrose || goingToRoss || goingToRho12
                  ? 'amber'
              : goingToDri || goingToGcf || goingToTsh
                ? 'emerald'
                : goingToAmi || goingToIota4 || goingToAsc || goingToOrdo
                  ? 'violet'
                  : goingToIpb
                    ? 'vermilion'
                    : goingToEttra || goingToSota
                      ? 'orange'
                      : goingToNrc
                        ? 'fjord'
                        : goingToSsf || goingToUngoc || goingToConas
                          ? 'blue'
                          : 'white'
      );
      setPhase('cover');

      window.setTimeout(() => {
        navigate(to);
        setPhase('reveal');
      }, 340);

      window.setTimeout(() => {
        setPhase('idle');
      }, 720);
    },
    [location.hash, location.pathname, navigate, phase]
  );

  return (
    <FlipContext.Provider value={{ flipTo }}>
      {children}

      {phase !== 'idle' ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
        >
          {/* Diagonal Curtain Layer */}
          <div
            className={`absolute inset-0 ${
              accentTone === 'teal'
                ? 'bg-[#071115]'
                : accentTone === 'crimson'
                  ? 'bg-[#140709]'
                  : accentTone === 'amber'
                    ? 'bg-[#140f06]'
                    : accentTone === 'emerald'
                      ? 'bg-[#06120a]'
                      : accentTone === 'violet'
                        ? 'bg-[#0d0a16]'
                        : accentTone === 'vermilion'
                          ? 'bg-[#120d0a]'
                          : accentTone === 'orange'
                            ? 'bg-[#140b05]'
                            : accentTone === 'fjord'
                              ? 'bg-[#081211]'
                              : accentTone === 'blue'
                                ? 'bg-[#080d16]'
                                : 'bg-[#0a0b0e]'
            } ${
              direction === 'forward'
                ? phase === 'cover'
                  ? 'diag-curtain-cover'
                  : 'diag-curtain-reveal'
                : phase === 'cover'
                  ? 'diag-curtain-cover-rev'
                  : 'diag-curtain-reveal-rev'
            }`}
          />

          {/* Glowing Diagonal Crease Line Sweeping Across the Page */}
          <div
            className={`absolute top-1/2 left-1/2 h-[2px] w-[220vmax] -translate-x-1/2 -translate-y-1/2 ${
              accentTone === 'teal'
                ? 'bg-gradient-to-r from-transparent via-teal-300 to-transparent shadow-[0_0_24px_rgba(94,234,212,0.85)]'
                : accentTone === 'crimson'
                  ? 'bg-gradient-to-r from-transparent via-red-400 to-transparent shadow-[0_0_24px_rgba(248,113,113,0.85)]'
                  : accentTone === 'amber'
                    ? 'bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_24px_rgba(251,191,36,0.85)]'
                    : accentTone === 'emerald'
                      ? 'bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_24px_rgba(52,211,153,0.85)]'
                      : accentTone === 'violet'
                        ? 'bg-gradient-to-r from-transparent via-violet-300 to-transparent shadow-[0_0_24px_rgba(196,181,253,0.85)]'
                        : accentTone === 'vermilion'
                          ? 'bg-gradient-to-r from-transparent via-[#e85d42] to-transparent shadow-[0_0_24px_rgba(232,93,66,0.85)]'
                          : accentTone === 'orange'
                            ? 'bg-gradient-to-r from-transparent via-orange-400 to-transparent shadow-[0_0_24px_rgba(251,146,60,0.85)]'
                            : accentTone === 'fjord'
                              ? 'bg-gradient-to-r from-transparent via-[#58b8a4] to-transparent shadow-[0_0_24px_rgba(88,184,164,0.85)]'
                              : accentTone === 'blue'
                                ? 'bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_24px_rgba(96,165,250,0.85)]'
                                : 'bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_24px_rgba(255,255,255,0.75)]'
            } ${direction === 'forward' ? 'diag-line-forward' : 'diag-line-reverse'}`}
          />
        </div>
      ) : null}
    </FlipContext.Provider>
  );
}
