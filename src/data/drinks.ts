import { DrinkItem } from '../types';

export const drinks: DrinkItem[] = [
  {
    id: 'flat-white',
    name: {
      ua: 'Флет-вайт',
      en: 'Flat White',
    },
    description: {
      ua: 'Подвійний еспресо з шовковистою молочною пінкою. М’який баланс шоколаду й смаженого мигдалю.',
      en: 'Double ristretto espresso with velvety microfoam. Balanced notes of dark cocoa and toasted almond.',
    },
    category: 'coffee',
    volume: {
      ua: '180 мл',
      en: '180 ml',
    },
    price: 105,
    image: '/src/assets/images/drink_flat_white_1796577626681.jpg',
  },
  {
    id: 'v60-pourover',
    name: {
      ua: 'Фільтр-кава V60',
      en: 'V60 Pour-Over',
    },
    description: {
      ua: 'Світле обсмаження зерна з Ефіопії, заварене вручну. Чайна легкість, бергамот і стиглий персик.',
      en: 'Hand-brewed single-origin Ethiopian filter coffee with tea-like clarity, bergamot, and ripe peach.',
    },
    category: 'coffee',
    volume: {
      ua: '250 мл',
      en: '250 ml',
    },
    price: 115,
    image: '/src/assets/images/drink_pourover_coffee_1796577626234.jpg',
  },
  {
    id: 'honey-lavender-raf',
    name: {
      ua: 'Медово-лавандовий раф',
      en: 'Honey Lavender Raf',
    },
    description: {
      ua: 'Ніжний вершковий кавовий напій із квітковим гречаним медом та суцвіттям карпатської лаванди.',
      en: 'Silky espresso whipped with cream, wildflower honey, and subtle Carpathian lavender aroma.',
    },
    category: 'coffee',
    volume: {
      ua: '250 мл',
      en: '250 ml',
    },
    price: 130,
    illustration: 'lavender-raf',
  },
  {
    id: 'carpathian-citrus-tea',
    name: {
      ua: 'Карпатський чай з чебрецем',
      en: 'Carpathian Thyme & Citrus Tea',
    },
    description: {
      ua: 'Ароматний трав’яний настій із гірського чебрецю, липового цвіту та часточок сушеного апельсина.',
      en: 'Warming infusion of mountain thyme, linden blossom, and sun-dried sweet orange slices.',
    },
    category: 'tea',
    volume: {
      ua: '400 мл',
      en: '400 ml',
    },
    price: 110,
    image: '/src/assets/images/drink_herbal_tea_1796577626605.jpg',
  },
  {
    id: 'oat-matcha-latte',
    name: {
      ua: 'Матча-лате на вівсяному',
      en: 'Oat Matcha Latte',
    },
    description: {
      ua: 'Церемоніальний японський зелений чай з Уджі, збитий вінчиком із теплим вівсяним молоком.',
      en: 'Ceremonial-grade Uji matcha whisked to order with steamed organic oat milk.',
    },
    category: 'tea',
    volume: {
      ua: '240 мл',
      en: '240 ml',
    },
    price: 135,
    illustration: 'matcha-latte',
  },
  {
    id: 'roasted-buckwheat-tea',
    name: {
      ua: 'Гречаний чай Ку Цяо',
      en: 'Roasted Buckwheat Tea',
    },
    description: {
      ua: 'Зігріваючий безкофеїновий напій із легким ароматом свіжої випічки, ванілі та горіха.',
      en: 'Naturally caffeine-free golden infusion with comforting notes of toasted biscuit and vanilla.',
    },
    category: 'tea',
    volume: {
      ua: '400 мл',
      en: '400 ml',
    },
    price: 105,
    illustration: 'buckwheat-tea',
  },
  {
    id: 'rosemary-espresso-tonic',
    name: {
      ua: 'Еспресо-тонік з розмарином',
      en: 'Rosemary Espresso Tonic',
    },
    description: {
      ua: 'Холодний еспресо на крафтовому тоніку з великим льодом, свіжим розмарином і цедрою апельсина.',
      en: 'Double espresso poured over crisp botanical tonic, clear ice, fresh rosemary, and orange peel.',
    },
    category: 'cold',
    volume: {
      ua: '300 мл',
      en: '300 ml',
    },
    price: 125,
    image: '/src/assets/images/drink_espresso_tonic_1796577627418.jpg',
  },
  {
    id: 'sea-buckthorn-lemonade',
    name: {
      ua: 'Обліпиховий лимонад',
      en: 'Sea Buckthorn Citrus Lemonade',
    },
    description: {
      ua: 'Освіжаючий домашній лимонад із протертої обліпихи, соку грейпфрута та ігристої води.',
      en: 'Bright house-made refresher blending tart sea buckthorn berries, grapefruit juice, and sparkling water.',
    },
    category: 'cold',
    volume: {
      ua: '330 мл',
      en: '330 ml',
    },
    price: 120,
    illustration: 'buckthorn-lemonade',
  },
];
