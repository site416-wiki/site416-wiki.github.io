import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DepartmentsDropdown } from '../components/DepartmentsDropdown';
import { SubfactionsMenu } from '../components/SubfactionsMenu';
import { usePageFlip } from '../components/DiagonalTransition';
import { useCms } from '../components/CmsProvider';
import { getPageTheme } from '../lib/pageThemes';

export default function DynamicCmsPage() {
  const location = useLocation();
  const { flipTo } = usePageFlip();
  const { pagesByRoute } = useCms();

  const cleanPath = (location.pathname || '/').replace(/\/+$/, '') || '/';
  const page = pagesByRoute[cleanPath];

  useEffect(() => {
    if (page?.title) {
      document.title = `${page.title} · Site-416 Wiki`;
    }
    const link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (link && page?.logo_url) link.href = page.logo_url;
  }, [page?.logo_url, page?.title]);

  if (!page || !page.is_custom_page) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0b] px-6 text-center text-white">
        <h1 className="text-3xl font-bold">Page Not Found</h1>
        <p className="mt-2 text-sm text-white/60">
          No department or subfaction record exists at{' '}
          <code className="text-white">{location.pathname}</code>.
        </p>
        <button
          type="button"
          onClick={() => flipTo('/')}
          className="mt-6 rounded-full bg-[#efefef] px-5 py-2 text-xs font-semibold text-[#0b0b0c] hover:bg-white"
        >
          Return to Site-416 Hub
        </button>
      </div>
    );
  }

  const theme = getPageTheme(page.route, page.theme_preset);

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
        fontFamily: theme.bodyFont,
      }}
      className="min-h-screen"
    >
      <header className="fixed inset-x-0 top-0 z-50 px-5 pt-4 sm:px-8">
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto] items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center gap-2.5 justify-self-start">
            <img
              src={page.logo_url || '/images/ec-official-seal.png'}
              alt=""
              width={30}
              height={30}
              className="h-7 w-7 object-contain"
            />
            <span className="hidden text-sm font-semibold tracking-tight text-white sm:inline">
              {page.title}
            </span>
          </div>

          <nav className="flex items-center gap-5 rounded-full border border-white/15 bg-[#0f1014]/85 px-5 py-2 text-xs font-medium text-white/80 shadow-xl backdrop-blur-xl">
            <DepartmentsDropdown currentPath={page.route} />
            <SubfactionsMenu currentPath={page.route} />
            {page.parent_route ? (
              <button
                type="button"
                onClick={() => flipTo(page.parent_route!)}
                className="inline-flex items-center gap-1 hover:text-white"
              >
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                Parent
              </button>
            ) : null}
          </nav>

          <div className="hidden justify-self-end md:flex">
            <button
              type="button"
              onClick={() => flipTo('/')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 transition hover:bg-white/15"
            >
              <img
                src="/images/ec-official-seal.png"
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5 object-contain"
              />
              Site-416
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative flex min-h-[75vh] w-full items-center justify-center overflow-hidden">
          <img
            src={page.hero_image_url || '/images/site416-hero.jpg'}
            alt={page.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to bottom, rgba(0,0,0,0.62), rgba(0,0,0,0.42), ${theme.bg})`,
            }}
          />
          <div className="relative z-10 mx-auto max-w-4xl px-6 pt-20 text-center">
            {page.logo_url ? (
              <img
                src={page.logo_url}
                alt=""
                width={80}
                height={80}
                className="mx-auto mb-5 h-20 w-20 object-contain"
              />
            ) : null}
            <h1
              style={{ fontFamily: theme.displayFont, color: theme.isLight ? '#ffffff' : theme.text }}
              className="text-4xl font-extrabold tracking-tight uppercase sm:text-6xl"
            >
              {page.title}
            </h1>
            {page.hero_subtitle ? (
              <p className="mt-4 text-lg text-white/80">{page.hero_subtitle}</p>
            ) : null}
          </div>
        </section>
      </main>
    </div>
  );
}
