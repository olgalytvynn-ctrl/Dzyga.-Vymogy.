import { useState } from 'react';
import { Coffee } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Button } from './Button';

const HERO_IMAGE = '/src/assets/images/hero_dzyga_cafe_1796577625339.jpg';

export function HeroSection() {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="bg-[#FAF7F2] border-b border-[#E4D8C8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#8C452B] mb-4">
              {t.hero.eyebrow}
            </p>

            <h1 className="font-display text-[2rem] sm:text-5xl lg:text-[3.5rem] font-semibold text-[#2A1C16] leading-[1.08] tracking-tight text-balance">
              {t.hero.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#5A4338] leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('menu')}
              >
                {t.hero.ctaMenu}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('books')}
              >
                {t.hero.ctaBooks}
              </Button>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E4D8C8] flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#7A6357]">
              <span>{t.hero.captionLocation}</span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.captionHours}</span>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="relative w-full min-h-[260px] sm:min-h-[360px] lg:min-h-[480px] rounded-2xl overflow-hidden bg-[#EAE0D0] border border-[#DFD2C0]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt={t.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={t.hero.imageAlt}
                  className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-br from-[#EFE6D8] to-[#DFD0BC] text-[#5A4338]"
                >
                  <Coffee className="w-10 h-10 opacity-70" aria-hidden="true" />
                  <span className="font-display text-2xl font-medium">{t.brandName}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
