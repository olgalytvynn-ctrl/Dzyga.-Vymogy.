import { Language } from '../types';

export interface TranslationSchema {
  docTitle: string;
  brandName: string;
  nav: {
    home: string;
    about: string;
    books: string;
    menu: string;
    contacts: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageSwitcherLabel: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaMenu: string;
    ctaBooks: string;
    imageAlt: string;
    captionLocation: string;
    captionHours: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    imageAlt: string;
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  books: {
    eyebrow: string;
    title: string;
    subtitle: string;
    detailsButton: string;
    currency: string;
    modal: {
      closeLabel: string;
      publisherLabel: string;
      yearLabel: string;
      pagesLabel: string;
      inquireButton: string;
      inquirePrefillPrefix: string;
    };
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      coffee: string;
      tea: string;
      cold: string;
    };
    categoryLabels: {
      coffee: string;
      tea: string;
      cold: string;
    };
    searchPlaceholder: string;
    searchLabel: string;
    clearFilters: string;
    emptyState: string;
    emptyHint: string;
    currency: string;
  };
  contacts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    addressLabel: string;
    addressValue: string;
    addressNote: string;
    hoursLabel: string;
    hoursWeekdays: string;
    hoursWeekends: string;
    phoneLabel: string;
    emailLabel: string;
    socialsLabel: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      contactHint: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
    };
    errors: {
      nameRequired: string;
      messageRequired: string;
      contactRequired: string;
      phoneInvalid: string;
      emailInvalid: string;
    };
    successMessage: string;
    demoNote: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    navigationTitle: string;
    visitTitle: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  ua: {
    docTitle: "Дзига — Книгарня-кав'ярня",
    brandName: 'Дзига',
    nav: {
      home: 'Головна',
      about: 'Про нас',
      books: 'Книги',
      menu: 'Меню',
      contacts: 'Контакти',
      openMenuLabel: 'Відкрити меню навігації',
      closeMenuLabel: 'Закрити меню навігації',
      languageSwitcherLabel: 'Вибір мови',
      primaryNavLabel: 'Основна навігація',
      mobileNavLabel: 'Мобільна навігація',
    },
    hero: {
      eyebrow: "Незалежна книгарня-кав'ярня",
      title: 'Місце, де історії звучать поруч із доброю кавою',
      subtitle:
        'Добірка сучасної та класичної літератури, зерно свіжого обсмаження й тихі дерев’яні столики біля вікна — для читання без поспіху.',
      ctaMenu: 'Переглянути меню',
      ctaBooks: 'Наші книги',
      imageAlt:
        'Відкрита книга на дубовому столі поруч із керамічною чашкою капучино біля сонячного вікна у книгарні-кав’ярні «Дзига»',
      captionLocation: 'вул. Книжкова, 14 · Львів',
      captionHours: 'Щодня з 08:30',
    },
    about: {
      eyebrow: 'Про нас',
      title: 'Теплий прихисток для тих, хто цінує папір і тишу',
      paragraph1:
        '«Дзига» народилася з простого бажання поєднати камерну незалежну книгарню та кав’ярню, де ніхто не підганяє. На наших полицях — видання, які ми читаємо й радимо самі: від української есеїстики та світової прози до альбомів про архітектуру.',
      paragraph2:
        'У залі завжди пахне меленим зерном, трав’яними зборами та свіжою типографською фарбою. Сюди приходять зранку на фільтр і кілька сторінок перед роботою або залишаються на вечірню розмову за чашкою чаю.',
      imageAlt:
        'Інтер’єр книгарні-кав’ярні «Дзига» з дерев’яними книжковими шафами, латунними лампами та столиками для читання',
      pillars: [
        {
          number: '01.',
          title: 'Авторська добірка книг',
          description:
            'Кожна книга на полицях обрана вручну — камерні незалежні видавництва, перекладна класика та книжки про мистецтво.',
        },
        {
          number: '02.',
          title: 'Спешелті-кава та чай',
          description:
            'Готуємо еспресо, фільтр на щодень, сезонні авторські рафи та цільнолистові карпатські й азійські чаї.',
        },
        {
          number: '03.',
          title: 'Простір без метушні',
          description:
            'М’яке світло, жива деревина й зручні місця біля вікна, де приємно читати, працювати чи ділитися думками.',
        },
      ],
    },
    books: {
      eyebrow: 'Книги',
      title: 'Полиця тижня',
      subtitle:
        'Демонстраційна добірка видань, які можна переглянути в залі «Дзиги» або придбати для домашньої бібліотеки.',
      detailsButton: 'Детальніше',
      currency: '₴',
      modal: {
        closeLabel: 'Закрити вікно з описом книги',
        publisherLabel: 'Видавництво',
        yearLabel: 'Рік видання',
        pagesLabel: 'Сторінок',
        inquireButton: 'Запитати про наявність',
        inquirePrefillPrefix: 'Вітаю! Хочу дізнатися про наявність книги: ',
      },
    },
    menu: {
      eyebrow: 'Меню',
      title: 'Напої до читання',
      subtitle:
        'Оберіть категорію, щоб переглянути класичну каву, зігріваючий чай або освіжаючі холодні напої.',
      filters: {
        all: 'Усі',
        coffee: 'Кава',
        tea: 'Чай',
        cold: 'Холодні напої',
      },
      categoryLabels: {
        coffee: 'Кава',
        tea: 'Чай',
        cold: 'Холодні напої',
      },
      searchPlaceholder: 'Пошук напою...',
      searchLabel: 'Пошук напою в меню',
      clearFilters: 'Показати всі напої',
      emptyState: 'Напоїв не знайдено',
      emptyHint: 'Спробуйте обрати іншу категорію або змінити запит.',
      currency: '₴',
    },
    contacts: {
      eyebrow: 'Контакти',
      title: 'Завітайте або напишіть нам',
      subtitle:
        'Шукаєте конкретну книгу, плануєте камерну зустріч чи хочете забронювати столик біля вікна — ми завжди раді відповісти.',
      infoTitle: 'Як нас знайти',
      addressLabel: 'Адреса (демо)',
      addressValue: 'вул. Книжкова, 14, Львів, 79000',
      addressNote: 'Демонстраційна адреса закладу',
      hoursLabel: 'Графік роботи',
      hoursWeekdays: 'Пн – Пт: 08:30 – 21:00',
      hoursWeekends: 'Сб – Нд: 09:30 – 22:00',
      phoneLabel: 'Телефон',
      emailLabel: 'Електронна пошта',
      socialsLabel: 'Соціальні мережі',
      formTitle: 'Написати в «Дзигу»',
      formSubtitle:
        'Залиште телефон або email, щоб ми могли зв’язатися з вами щодо наявності книг чи інших запитань.',
      fields: {
        nameLabel: "Ім'я",
        namePlaceholder: 'Олена Коваль',
        phoneLabel: 'Телефон',
        phonePlaceholder: '+380 67 123 45 67',
        emailLabel: 'Email',
        emailPlaceholder: 'olena@example.com',
        contactHint: 'Вкажіть щонайменше один спосіб зв’язку: телефон або email.',
        messageLabel: 'Повідомлення',
        messagePlaceholder: 'Підкажіть, будь ласка, чи є в наявності...',
        submitButton: 'Надіслати',
      },
      errors: {
        nameRequired: "Будь ласка, вкажіть ваше ім'я.",
        messageRequired: 'Будь ласка, напишіть повідомлення.',
        contactRequired: 'Вкажіть телефон або email, щоб ми могли вам відповісти.',
        phoneInvalid: 'Перевірте формат номера телефону (наприклад, +380 67 123 45 67).',
        emailInvalid: 'Введіть коректну адресу електронної пошти (наприклад, name@example.com).',
      },
      successMessage: 'Дякуємо! Ваше повідомлення успішно надіслано',
      demoNote:
        'Примітка: це демонстраційна форма з локальною перевіркою полів; дані не передаються на зовнішній сервер.',
    },
    footer: {
      tagline: "Незалежна книгарня-кав'ярня — книги, спешелті-кава та спокійні ранки.",
      copyright: '© 2026 Дзига. Усі права захищено.',
      navigationTitle: 'Розділи',
      visitTitle: 'Години та адреса',
    },
  },
  en: {
    docTitle: 'Dzyga — Bookstore & Café',
    brandName: 'Dzyga',
    nav: {
      home: 'Home',
      about: 'About',
      books: 'Books',
      menu: 'Menu',
      contacts: 'Contacts',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      languageSwitcherLabel: 'Language selection',
      primaryNavLabel: 'Primary navigation',
      mobileNavLabel: 'Mobile navigation',
    },
    hero: {
      eyebrow: 'Independent Bookstore & Café',
      title: 'Where good stories meet unhurried specialty coffee',
      subtitle:
        'Curated contemporary and classic editions, freshly roasted coffee beans, and sunlit wooden tables made for lingering over a chapter.',
      ctaMenu: 'Explore Menu',
      ctaBooks: 'Our Books',
      imageAlt:
        'Open hardcover book on an oak table next to a ceramic cappuccino cup beside a sunlit window at Dzyga bookstore-café',
      captionLocation: '14 Knyzhkova St · Lviv',
      captionHours: 'Daily from 08:30',
    },
    about: {
      eyebrow: 'About Us',
      title: 'A warm sanctuary for paper pages and quiet mornings',
      paragraph1:
        'Dzyga grew from a simple idea: to bring together an intimate independent bookshop and a neighborhood café where time slows down. Our shelves carry books we genuinely love and recommend — from Ukrainian essays and European fiction to architectural monographs.',
      paragraph2:
        'The room always smells of freshly ground coffee, mountain herbs, and crisp print. Drop in for a morning pour-over and a few chapters, or stay until dusk for unhurried conversation over pot-brewed tea.',
      imageAlt:
        'Interior of Dzyga bookstore-café with floor-to-ceiling wooden bookshelves, brass reading lamps, and intimate café tables',
      pillars: [
        {
          number: '01.',
          title: 'Handpicked Editions',
          description:
            'Every title is selected by our booksellers — independent Ukrainian presses, translated literature, and art books.',
        },
        {
          number: '02.',
          title: 'Specialty Coffee & Tea',
          description:
            'Dialed-in espresso, daily filter brews, seasonal signature lattes, and whole-leaf Carpathian and Asian teas.',
        },
        {
          number: '03.',
          title: 'Unhurried Atmosphere',
          description:
            'Soft window light, warm oak furniture, and quiet reading tables designed for focus, rest, and thoughtful dialogue.',
        },
      ],
    },
    books: {
      eyebrow: 'Books',
      title: 'Shelf Highlights',
      subtitle:
        'A curated demonstration selection of editions you can browse in our reading room or pick up for your home shelf.',
      detailsButton: 'Details',
      currency: 'UAH',
      modal: {
        closeLabel: 'Close book details dialog',
        publisherLabel: 'Publisher',
        yearLabel: 'Published',
        pagesLabel: 'Pages',
        inquireButton: 'Ask about availability',
        inquirePrefillPrefix: 'Hello! I would like to ask about the availability of: ',
      },
    },
    menu: {
      eyebrow: 'Menu',
      title: 'Drinks to Read By',
      subtitle:
        'Filter by category to explore our specialty coffees, warming loose-leaf teas, and chilled seasonal refreshments.',
      filters: {
        all: 'All',
        coffee: 'Coffee',
        tea: 'Tea',
        cold: 'Cold Drinks',
      },
      categoryLabels: {
        coffee: 'Coffee',
        tea: 'Tea',
        cold: 'Cold Drinks',
      },
      searchPlaceholder: 'Search drinks...',
      searchLabel: 'Search drinks in menu',
      clearFilters: 'Show all drinks',
      emptyState: 'No drinks found',
      emptyHint: 'Try selecting a different category or adjusting your search query.',
      currency: 'UAH',
    },
    contacts: {
      eyebrow: 'Contacts',
      title: 'Visit or write to us',
      subtitle:
        'Looking for a specific edition, planning an intimate book talk, or reserving a corner table? Send us a note anytime.',
      infoTitle: 'Where to find us',
      addressLabel: 'Address (demo)',
      addressValue: '14 Knyzhkova St, Lviv, 79000',
      addressNote: 'Demonstration café address',
      hoursLabel: 'Opening Hours',
      hoursWeekdays: 'Mon – Fri: 08:30 – 21:00',
      hoursWeekends: 'Sat – Sun: 09:30 – 22:00',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      socialsLabel: 'Social Media',
      formTitle: 'Send a note to Dzyga',
      formSubtitle:
        'Leave a phone number or email address so we can reply regarding book availability or any questions.',
      fields: {
        nameLabel: 'Name',
        namePlaceholder: 'Olena Koval',
        phoneLabel: 'Phone',
        phonePlaceholder: '+380 67 123 45 67',
        emailLabel: 'Email',
        emailPlaceholder: 'olena@example.com',
        contactHint: 'Please provide at least one contact method: phone or email.',
        messageLabel: 'Message',
        messagePlaceholder: 'Hello, I wanted to check if you have...',
        submitButton: 'Send',
      },
      errors: {
        nameRequired: 'Please enter your name.',
        messageRequired: 'Please enter your message.',
        contactRequired: 'Please provide a phone number or an email address.',
        phoneInvalid: 'Please enter a valid phone number (e.g., +380 67 123 45 67).',
        emailInvalid: 'Please enter a valid email address (e.g., name@example.com).',
      },
      successMessage: 'Thank you! Your message has been sent successfully',
      demoNote:
        'Note: this is a demonstration contact form with client-side validation; messages are not transmitted to an external server.',
    },
    footer: {
      tagline: 'Independent bookstore & café — curated books, specialty coffee, and calm mornings.',
      copyright: '© 2026 Dzyga. All rights reserved.',
      navigationTitle: 'Sections',
      visitTitle: 'Hours & Address',
    },
  },
};
