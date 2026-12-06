import { useState } from 'react';
import { Coffee } from 'lucide-react';
import { DrinkItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { DrinkArtwork } from './DrinkArtwork';

interface DrinkCardProps {
  drink: DrinkItem;
}

export function DrinkCard({ drink }: DrinkCardProps) {
  const { language, t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  const drinkName = drink.name[language];
  const categoryLabel = t.menu.categoryLabels[drink.category];

  return (
    <article className="group flex flex-col bg-[#FFFDF9] border border-[#E4D8C8] rounded-xl overflow-hidden transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DC]">
        {drink.image && !imageError ? (
          <img
            src={drink.image}
            alt={drinkName}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : drink.illustration ? (
          <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
            <DrinkArtwork type={drink.illustration} alt={drinkName} />
          </div>
        ) : (
          <div
            role="img"
            aria-label={drinkName}
            className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F3ECE1] to-[#E6D9C7] text-[#6B4F41] p-4 text-center"
          >
            <Coffee className="w-8 h-8 opacity-75" aria-hidden="true" />
            <span className="font-display text-lg font-medium">{drinkName}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <p className="text-xs font-medium text-[#7A6357] mb-1.5">
          {categoryLabel}
        </p>

        <h3 className="font-display text-2xl font-semibold text-[#2A1C16] leading-snug">
          {drinkName}
        </h3>

        <p className="text-sm text-[#5A4338] leading-relaxed mt-2 mb-4 flex-1">
          {drink.description[language]}
        </p>

        <div className="pt-3.5 border-t border-[#ECE2D4] flex items-center justify-between">
          <span className="text-xs font-medium text-[#7A6357] tabular-nums">
            {drink.volume[language]}
          </span>
          <span className="text-lg font-semibold text-[#2A1C16] tabular-nums whitespace-nowrap">
            {drink.price} {t.menu.currency}
          </span>
        </div>
      </div>
    </article>
  );
}
