export type Language = 'ua' | 'en';

export type DrinkCategory = 'all' | 'coffee' | 'tea' | 'cold';

export type DrinkItemCategory = Exclude<DrinkCategory, 'all'>;

export interface LocalizedText {
  ua: string;
  en: string;
}

export interface BookItem {
  id: string;
  title: LocalizedText;
  author: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  genre: LocalizedText;
  publisher: LocalizedText;
  year: number;
  pages: number;
  price: number;
  coverStyle: {
    bg: string;
    accent: string;
    ink: string;
    motif: 'arch' | 'waves' | 'botanical' | 'compass' | 'lattice' | 'horizon';
  };
}

export type DrinkIllustrationType =
  | 'lavender-raf'
  | 'matcha-latte'
  | 'buckwheat-tea'
  | 'buckthorn-lemonade';

export interface DrinkItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  category: DrinkItemCategory;
  volume: LocalizedText;
  price: number;
  image?: string;
  illustration?: DrinkIllustrationType;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export type ContactErrorKey =
  | 'nameRequired'
  | 'messageRequired'
  | 'contactRequired'
  | 'phoneInvalid'
  | 'emailInvalid';

export interface ContactFormErrors {
  name?: Extract<ContactErrorKey, 'nameRequired'>;
  phone?: Extract<ContactErrorKey, 'phoneInvalid'>;
  email?: Extract<ContactErrorKey, 'emailInvalid'>;
  contact?: Extract<ContactErrorKey, 'contactRequired'>;
  message?: Extract<ContactErrorKey, 'messageRequired'>;
}
