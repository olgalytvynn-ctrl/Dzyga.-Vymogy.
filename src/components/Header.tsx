import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'books', label: t.nav.books },
    { id: 'menu', label: t.nav.menu },
    { id: 'contacts', label: t.nav.contacts },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    window.requestAnimationFrame(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E4D8C8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6 lg:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#2A1C16] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A2E] rounded"
        >
          {t.brandName}
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label={t.nav.primaryNavLabel}
          className="hidden md:flex items-center gap-5 lg:gap-8"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
              className="text-sm font-medium text-[#5A4338] hover:text-[#2A1C16] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#A84A2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A2E] rounded-xs"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Burger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageSwitcherLabel}
            className="inline-flex items-center p-0.5 rounded-lg bg-[#EFE7DB] border border-[#DFD2C0]"
          >
            <button
              type="button"
              onClick={() => setLanguage('ua')}
              aria-pressed={language === 'ua'}
              className={`min-h-[36px] sm:min-h-[38px] px-2.5 sm:px-3 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A2E] ${
                language === 'ua'
                  ? 'bg-[#2A1C16] text-[#FAF7F2] shadow-xs'
                  : 'text-[#5A4338] hover:text-[#2A1C16]'
              }`}
            >
              UA
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[36px] sm:min-h-[38px] px-2.5 sm:px-3 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A2E] ${
                language === 'en'
                  ? 'bg-[#2A1C16] text-[#FAF7F2] shadow-xs'
                  : 'text-[#5A4338] hover:text-[#2A1C16]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
            className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#2A1C16] hover:bg-[#EFE7DB] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A2E]"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (< 768px) */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label={t.nav.mobileNavLabel}
          className="md:hidden border-t border-[#E4D8C8] bg-[#FAF7F2] px-4 py-3 shadow-md"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="flex items-center w-full min-h-[48px] px-3 rounded-lg text-base font-medium text-[#2A1C16] hover:bg-[#EFE7DB] active:bg-[#E4D8C8] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
