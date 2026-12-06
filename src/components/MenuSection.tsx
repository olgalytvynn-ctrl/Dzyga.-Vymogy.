import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { drinks } from '../data/drinks';
import { DrinkCategory } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { DrinkCard } from './DrinkCard';
import { Button } from './Button';

export function MenuSection() {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<DrinkCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filterButtons: { id: DrinkCategory; label: string }[] = [
    { id: 'all', label: t.menu.filters.all },
    { id: 'coffee', label: t.menu.filters.coffee },
    { id: 'tea', label: t.menu.filters.tea },
    { id: 'cold', label: t.menu.filters.cold },
  ];

  const handleCategoryChange = (category: DrinkCategory) => {
    setActiveCategory(category);
    // Reset search query when switching categories so populated categories always show items
    if (searchQuery) {
      setSearchQuery('');
    }
  };

  const filteredDrinks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return drinks.filter((drink) => {
      const matchesCategory =
        activeCategory === 'all' || drink.category === activeCategory;
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;

      const name = drink.name[language].toLowerCase();
      const description = drink.description[language].toLowerCase();
      return name.includes(normalizedQuery) || description.includes(normalizedQuery);
    });
  }, [activeCategory, searchQuery, language]);

  return (
    <section
      id="menu"
      className="bg-[#F3EDE3] border-b border-[#E4D8C8] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-sm font-medium text-[#8C452B] mb-3">
            {t.menu.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#2A1C16] leading-tight text-balance">
            {t.menu.title}
          </h2>
          <p className="mt-3 text-base text-[#5A4338] leading-relaxed">
            {t.menu.subtitle}
          </p>
        </div>

        {/* Category Filters & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 sm:mb-10">
          <div
            role="group"
            aria-label={t.menu.eyebrow}
            className="flex flex-wrap items-center gap-2"
          >
            {filterButtons.map((btn) => {
              const isActive = activeCategory === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => handleCategoryChange(btn.id)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3EDE3] ${
                    isActive
                      ? 'bg-[#2A1C16] text-[#FAF7F2] border border-[#2A1C16] shadow-xs'
                      : 'bg-[#FFFDF9] text-[#4B372E] border border-[#D8C9B5] hover:border-[#2A1C16] hover:text-[#2A1C16]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <label htmlFor="drink-search-input" className="sr-only">
              {t.menu.searchLabel}
            </label>
            <Search
              className="w-4 h-4 text-[#7A6357] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="drink-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-9 py-2 bg-[#FFFDF9] border border-[#D8C9B5] rounded-lg text-sm text-[#2A1C16] placeholder:text-[#8A7568] focus:outline-none focus:border-[#A84A2E] focus:ring-2 focus:ring-[#A84A2E]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.menu.clearFilters}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-md text-[#7A6357] hover:text-[#2A1C16] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Drinks Grid or Empty State */}
        {filteredDrinks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDrinks.map((drink) => (
              <DrinkCard key={drink.id} drink={drink} />
            ))}
          </div>
        ) : (
          <div
            role="status"
            aria-live="polite"
            className="bg-[#FFFDF9] border border-[#E4D8C8] rounded-xl px-6 py-14 text-center max-w-xl mx-auto"
          >
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1C16]">
              {t.menu.emptyState}
            </p>
            <p className="mt-2 text-sm sm:text-base text-[#5A4338]">
              {t.menu.emptyHint}
            </p>
            <div className="mt-6">
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
              >
                {t.menu.clearFilters}
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
