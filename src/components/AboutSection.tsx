import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const ABOUT_IMAGE = '/src/assets/images/about_dzyga_interior_1796577625681.jpg';

export function AboutSection() {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="bg-[#F3EDE3] border-b border-[#E4D8C8] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#E6DAC8] border border-[#D8C9B5]">
              {!imageError ? (
                <img
                  src={ABOUT_IMAGE}
                  alt={t.about.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={t.about.imageAlt}
                  className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 bg-gradient-to-br from-[#EDE3D4] to-[#DCD0BE] text-[#5A4338]"
                >
                  <BookOpen className="w-10 h-10 opacity-70" aria-hidden="true" />
                  <span className="font-display text-2xl font-medium">{t.brandName}</span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#8C452B] mb-3">
              {t.about.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#2A1C16] leading-tight text-balance">
              {t.about.title}
            </h2>
            <p className="mt-5 text-base text-[#4B372E] leading-relaxed">
              {t.about.paragraph1}
            </p>
            <p className="mt-4 text-base text-[#4B372E] leading-relaxed">
              {t.about.paragraph2}
            </p>
          </div>
        </div>

        <div className="mt-14 pt-12 border-t border-[#DFD2C0] grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {t.about.pillars.map((pillar) => (
            <div key={pillar.number} className="flex flex-col">
              <span className="font-display text-xl font-semibold text-[#A84A2E] tabular-nums">
                {pillar.number}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#2A1C16] mt-2">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base text-[#5A4338] leading-relaxed mt-2">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
