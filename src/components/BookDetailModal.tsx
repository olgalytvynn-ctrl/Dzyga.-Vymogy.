import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BookItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { BookCover } from './BookCard';
import { Button } from './Button';

interface BookDetailModalProps {
  book: BookItem | null;
  onClose: () => void;
  onInquire: (bookTitle: string) => void;
}

export function BookDetailModal({ book, onClose, onInquire }: BookDetailModalProps) {
  const { language, t } = useLanguage();

  useEffect(() => {
    if (!book) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [book, onClose]);

  if (!book) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A1C16]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] border border-[#DFD2C0] rounded-2xl p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.books.modal.closeLabel}
          className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-lg text-[#5A4338] hover:text-[#2A1C16] hover:bg-[#EDE4D7] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A84A2E]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="sm:col-span-5 max-w-[220px] mx-auto sm:max-w-none w-full">
            <BookCover book={book} compact />
          </div>

          <div className="sm:col-span-7 flex flex-col">
            <p className="text-xs font-medium text-[#7A6357] mb-2">
              {book.genre[language]}
            </p>
            <h3
              id="book-modal-title"
              className="font-display text-3xl font-semibold text-[#2A1C16] leading-tight text-balance pr-8"
            >
              {book.title[language]}
            </h3>
            <p className="text-base font-medium text-[#6B4F41] mt-1.5">
              {book.author[language]}
            </p>

            <p className="text-sm sm:text-base text-[#4B372E] leading-relaxed mt-4">
              {book.fullDescription[language]}
            </p>

            <dl className="mt-6 pt-5 border-t border-[#E4D8C8] grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-xs text-[#7A6357]">{t.books.modal.publisherLabel}</dt>
                <dd className="font-medium text-[#2A1C16] mt-0.5">{book.publisher[language]}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#7A6357]">{t.books.modal.yearLabel}</dt>
                <dd className="font-medium text-[#2A1C16] mt-0.5 tabular-nums">{book.year}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#7A6357]">{t.books.modal.pagesLabel}</dt>
                <dd className="font-medium text-[#2A1C16] mt-0.5 tabular-nums">{book.pages}</dd>
              </div>
            </dl>

            <div className="mt-6 pt-5 border-t border-[#E4D8C8] flex flex-wrap items-center justify-between gap-4">
              <span className="text-2xl font-semibold text-[#2A1C16] tabular-nums">
                {book.price} {t.books.currency}
              </span>
              <Button
                variant="primary"
                size="md"
                onClick={() => onInquire(book.title[language])}
              >
                {t.books.modal.inquireButton}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
