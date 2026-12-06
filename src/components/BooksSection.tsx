import { useState } from 'react';
import { books } from '../data/books';
import { BookItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { BookCard } from './BookCard';
import { BookDetailModal } from './BookDetailModal';

interface BooksSectionProps {
  onInquireBook: (bookTitle: string) => void;
}

export function BooksSection({ onInquireBook }: BooksSectionProps) {
  const { t } = useLanguage();
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);

  const handleInquire = (bookTitle: string) => {
    setSelectedBook(null);
    onInquireBook(bookTitle);
  };

  return (
    <section
      id="books"
      className="bg-[#FAF7F2] border-b border-[#E4D8C8] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-medium text-[#8C452B] mb-3">
            {t.books.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#2A1C16] leading-tight text-balance">
            {t.books.title}
          </h2>
          <p className="mt-3 text-base text-[#5A4338] leading-relaxed">
            {t.books.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onSelect={setSelectedBook}
            />
          ))}
        </div>
      </div>

      <BookDetailModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
        onInquire={handleInquire}
      />
    </section>
  );
}
