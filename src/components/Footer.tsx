import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'books', label: t.nav.books },
    { id: 'menu', label: t.nav.menu },
    { id: 'contacts', label: t.nav.contacts },
  ];

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#2A1C16] text-[#EDE3D4] border-t border-[#3E2B22]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-bold text-[#FAF7F2]">
              {t.brandName}
            </p>
            <p className="mt-3 text-sm text-[#CBBBA8] leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#C89D6C] mb-3">
              {t.footer.navigationTitle}
            </p>
            <ul className="space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className="text-[#EDE3D4] hover:text-[#FAF7F2] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 text-sm text-[#CBBBA8] space-y-1.5">
            <p className="text-xs font-semibold text-[#C89D6C] mb-3">
              {t.footer.visitTitle}
            </p>
            <p className="text-[#FAF7F2]">{t.contacts.addressValue}</p>
            <p className="tabular-nums">{t.contacts.hoursWeekdays}</p>
            <p className="tabular-nums">{t.contacts.hoursWeekends}</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#3E2B22] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#B3A18E]">
          <p>{t.footer.copyright}</p>
          <p>hello@dzyga-cafe.ua</p>
        </div>
      </div>
    </footer>
  );
}
