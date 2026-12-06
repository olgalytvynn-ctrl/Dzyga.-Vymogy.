import { BookItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { Button } from './Button';

interface BookCardProps {
  book: BookItem;
  onSelect: (book: BookItem) => void;
}

function CoverMotif({
  motif,
  accent,
}: {
  motif: BookItem['coverStyle']['motif'];
  accent: string;
}) {
  switch (motif) {
    case 'arch':
      return (
        <svg viewBox="0 0 120 100" className="w-24 h-20 opacity-85" aria-hidden="true">
          <path
            d="M25 90 V48 C25 26 40 12 60 12 C80 12 95 26 95 48 V90"
            fill="none"
            stroke={accent}
            strokeWidth="2"
          />
          <path
            d="M40 90 V50 C40 36 49 26 60 26 C71 26 80 36 80 50 V90"
            fill="none"
            stroke={accent}
            strokeWidth="1.25"
            opacity="0.7"
          />
          <circle cx="60" cy="48" r="5" fill={accent} />
        </svg>
      );
    case 'lattice':
      return (
        <svg viewBox="0 0 120 100" className="w-24 h-20 opacity-85" aria-hidden="true">
          <rect x="24" y="16" width="72" height="68" fill="none" stroke={accent} strokeWidth="2" />
          <line x1="60" y1="16" x2="60" y2="84" stroke={accent} strokeWidth="1.25" />
          <line x1="24" y1="50" x2="96" y2="50" stroke={accent} strokeWidth="1.25" />
          <circle cx="60" cy="50" r="14" fill="none" stroke={accent} strokeWidth="1.5" />
        </svg>
      );
    case 'botanical':
      return (
        <svg viewBox="0 0 120 100" className="w-24 h-20 opacity-85" aria-hidden="true">
          <path d="M60 88 V16" stroke={accent} strokeWidth="1.75" />
          <path
            d="M60 68 C42 66 34 52 38 40 C50 42 58 52 60 68 Z"
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
          />
          <path
            d="M60 54 C78 52 86 38 82 26 C70 28 62 38 60 54 Z"
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
          />
          <circle cx="60" cy="18" r="4" fill={accent} />
        </svg>
      );
    case 'waves':
      return (
        <svg viewBox="0 0 120 100" className="w-24 h-20 opacity-85" aria-hidden="true">
          <path
            d="M16 32 Q38 18 60 32 T104 32"
            fill="none"
            stroke={accent}
            strokeWidth="1.75"
          />
          <path
            d="M16 50 Q38 36 60 50 T104 50"
            fill="none"
            stroke={accent}
            strokeWidth="1.75"
          />
          <path
            d="M16 68 Q38 54 60 68 T104 68"
            fill="none"
            stroke={accent}
            strokeWidth="1.75"
          />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 120 100" className="w-24 h-20 opacity-85" aria-hidden="true">
          <circle cx="60" cy="50" r="32" fill="none" stroke={accent} strokeWidth="1.75" />
          <circle cx="60" cy="50" r="18" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
          <path d="M60 12 V88 M22 50 H98" stroke={accent} strokeWidth="1.25" />
          <polygon points="60,28 65,50 60,72 55,50" fill={accent} opacity="0.8" />
        </svg>
      );
    case 'horizon':
      return (
        <svg viewBox="0 0 120 100" className="w-24 h-20 opacity-85" aria-hidden="true">
          <circle cx="60" cy="54" r="18" fill="none" stroke={accent} strokeWidth="1.75" />
          <line x1="16" y1="62" x2="104" y2="62" stroke={accent} strokeWidth="1.75" />
          <line x1="28" y1="74" x2="92" y2="74" stroke={accent} strokeWidth="1.2" opacity="0.7" />
        </svg>
      );
  }
}

export function BookCover({
  book,
  compact = false,
}: {
  book: BookItem;
  compact?: boolean;
}) {
  const { language } = useLanguage();
  const { bg, accent, ink, motif } = book.coverStyle;

  return (
    <div
      role="img"
      aria-label={`${book.title[language]} — ${book.author[language]}`}
      style={{ backgroundColor: bg, color: ink }}
      className="relative aspect-[3/4] w-full overflow-hidden rounded-lg p-5 sm:p-6 flex flex-col justify-between shadow-sm select-none"
    >
      {/* Subtle book spine groove */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/20 via-black/5 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border opacity-20 rounded-sm"
        style={{ borderColor: accent }}
      />

      <div className="relative z-10 pl-1">
        <p
          className="text-[11px] font-medium tracking-wider opacity-85 truncate"
          style={{ color: accent }}
        >
          {book.author[language]}
        </p>
        <h4
          className={`font-display font-semibold leading-tight mt-2 text-balance ${
            compact ? 'text-xl sm:text-2xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {book.title[language]}
        </h4>
      </div>

      <div className="relative z-10 flex items-center justify-center my-auto py-2">
        <CoverMotif motif={motif} accent={accent} />
      </div>

      <div className="relative z-10 pl-1 flex items-center justify-between text-[11px] opacity-80">
        <span className="truncate">{book.publisher[language]}</span>
        <span className="tabular-nums shrink-0 ml-2">{book.year}</span>
      </div>
    </div>
  );
}

export function BookCard({ book, onSelect }: BookCardProps) {
  const { language, t } = useLanguage();

  return (
    <article className="group flex flex-col bg-[#FFFDF9] border border-[#E4D8C8] rounded-xl p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-5 overflow-hidden rounded-lg">
        <div className="transition-transform duration-300 ease-out group-hover:scale-[1.015]">
          <BookCover book={book} />
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-[#7A6357] mb-2">
        <span>{book.genre[language]}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{book.year}</span>
      </div>

      <h3 className="font-display text-2xl font-semibold text-[#2A1C16] leading-snug text-balance">
        {book.title[language]}
      </h3>

      <p className="text-sm font-medium text-[#6B4F41] mt-1">
        {book.author[language]}
      </p>

      <p className="text-sm text-[#5A4338] leading-relaxed mt-3 mb-5 flex-1">
        {book.shortDescription[language]}
      </p>

      <div className="pt-4 border-t border-[#ECE2D4] flex items-center justify-between gap-4">
        <span className="text-lg font-semibold text-[#2A1C16] tabular-nums whitespace-nowrap">
          {book.price} {t.books.currency}
        </span>
        <Button
          variant="outline"
          size="md"
          onClick={() => onSelect(book)}
          aria-label={`${t.books.detailsButton}: ${book.title[language]}`}
        >
          {t.books.detailsButton}
        </Button>
      </div>
    </article>
  );
}
