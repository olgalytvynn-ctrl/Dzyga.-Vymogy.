import { useCallback, useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { BooksSection } from './components/BooksSection';
import { MenuSection } from './components/MenuSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';

function DzygaPageContent() {
  const { t } = useLanguage();
  const [prefillMessage, setPrefillMessage] = useState<string>('');

  const handleInquireBook = useCallback(
    (bookTitle: string) => {
      setPrefillMessage(`${t.books.modal.inquirePrefillPrefix}«${bookTitle}».`);
      const contactsEl = document.getElementById('contacts');
      if (contactsEl) {
        contactsEl.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [t.books.modal.inquirePrefillPrefix]
  );

  const handlePrefillConsumed = useCallback(() => {
    setPrefillMessage('');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2A1C16] overflow-x-clip">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <BooksSection onInquireBook={handleInquireBook} />
        <MenuSection />
        <ContactsSection
          prefillMessage={prefillMessage}
          onPrefillConsumed={handlePrefillConsumed}
        />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <DzygaPageContent />
    </LanguageProvider>
  );
}
