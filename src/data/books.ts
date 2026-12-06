import { BookItem } from '../types';

export const books: BookItem[] = [
  {
    id: 'quiet-streets-galicia',
    title: {
      ua: 'Тихі вулиці та кав’ярні',
      en: 'Quiet Streets & Coffeehouses',
    },
    author: {
      ua: 'Софія Андрухович',
      en: 'Sofia Andrukhovych',
    },
    shortDescription: {
      ua: 'Есеї про пам’ять європейських міст, старі бібліотеки та ранкові звички мешканців.',
      en: 'Essays on the memory of European cities, old libraries, and unhurried morning rituals.',
    },
    fullDescription: {
      ua: 'Збірка ліричної есеїстики, у якій міські фасади, запахи кав’ярень і загублені листи на полях книжок складаються в інтимну карту мандрівок. Ідеальне читання для неквапливої неділі.',
      en: 'A collection of lyrical essays where city facades, café aromas, and marginalia weave into an intimate travelogue. Ideal companion for a slow Sunday morning.',
    },
    genre: {
      ua: 'Есеїстика',
      en: 'Essays',
    },
    publisher: {
      ua: 'Видавництво Старого Лева',
      en: 'Old Lion Publishing',
    },
    year: 2024,
    pages: 232,
    price: 420,
    coverStyle: {
      bg: '#3D2921',
      accent: '#D8A47F',
      ink: '#FAF7F2',
      motif: 'arch',
    },
  },
  {
    id: 'anatomy-of-paper',
    title: {
      ua: 'Анатомія паперу і літер',
      en: 'Anatomy of Paper & Type',
    },
    author: {
      ua: 'Тарас Прохасько',
      en: 'Taras Prokhasko',
    },
    shortDescription: {
      ua: 'Історія книгодруку, ручних шрифтів і культури приватних читалень у XX столітті.',
      en: 'A visual chronicle of bookbinding, letterpress typography, and independent reading rooms.',
    },
    fullDescription: {
      ua: 'Ілюстроване видання для тих, хто любить відчувати фактуру паперу. Автор простежує шлях книги від майстерні гравера до затишних європейських букіністів.',
      en: 'An illustrated volume for lovers of tactile print. Traces the craft of bookmaking from letterpress workshops to neighborhood European bookshops.',
    },
    genre: {
      ua: 'Мистецтво книги',
      en: 'Book Design',
    },
    publisher: {
      ua: 'Комора',
      en: 'Komora Press',
    },
    year: 2025,
    pages: 288,
    price: 580,
    coverStyle: {
      bg: '#E8DFD1',
      accent: '#A84A2E',
      ink: '#2A1C16',
      motif: 'lattice',
    },
  },
  {
    id: 'botanical-atlas-carpathians',
    title: {
      ua: 'Гербарій гірських схилів',
      en: 'Herbarium of Mountain Slopes',
    },
    author: {
      ua: 'Оксана Забужко',
      en: 'Oksana Zabuzhko',
    },
    shortDescription: {
      ua: 'Художні нотатки про карпатські трави, сезонні ритми й давню ботанічну графіку.',
      en: 'Poetic field notes on Carpathian flora, seasonal rhythms, and archival botanical plates.',
    },
    fullDescription: {
      ua: 'Поєднання ботанічних замальовок та короткої прози про чебрець, звіробій, гірську м’яту і спокій високогір’я. Видання надруковано на теплому кремовому папері.',
      en: 'A blend of botanical sketches and short prose on wild thyme, mountain mint, and alpine stillness. Printed on warm archival cream stock.',
    },
    genre: {
      ua: 'Проза та ілюстрація',
      en: 'Illustrated Prose',
    },
    publisher: {
      ua: 'А-БА-БА-ГА-ЛА-МА-ГА',
      en: 'A-BA-BA-HA-LA-MA-HA',
    },
    year: 2024,
    pages: 196,
    price: 490,
    coverStyle: {
      bg: '#4A5546',
      accent: '#E2D4B7',
      ink: '#FAF7F2',
      motif: 'botanical',
    },
  },
  {
    id: 'letters-from-rainy-coast',
    title: {
      ua: 'Листи з дощового узбережжя',
      en: 'Letters from a Rainy Coast',
    },
    author: {
      ua: 'Італо Кальвіно',
      en: 'Italo Calvino',
    },
    shortDescription: {
      ua: 'Камерний роман у новелах про читача, який шукає загублене закінчення історії.',
      en: 'A chamber novel in linked vignettes about a reader searching for a missing final chapter.',
    },
    fullDescription: {
      ua: 'Тонка інтелектуальна гра з уявою та літературними формами. Книга про магію першого абзацу, нічні потяги й випадкові зустрічі у книгарнях.',
      en: 'A luminous meditation on storytelling, night trains, and chance encounters inside quiet bookshops. Translated in an unabridged collector edition.',
    },
    genre: {
      ua: 'Зарубіжна класика',
      en: 'World Classics',
    },
    publisher: {
      ua: 'Видавництво 21',
      en: 'Publishing House 21',
    },
    year: 2023,
    pages: 312,
    price: 395,
    coverStyle: {
      bg: '#8C3F2B',
      accent: '#F3E8D8',
      ink: '#FAF7F2',
      motif: 'waves',
    },
  },
  {
    id: 'coffee-rituals-and-maps',
    title: {
      ua: 'Путівник повільними ранками',
      en: 'A Field Guide to Slow Mornings',
    },
    author: {
      ua: 'Клара Фінч',
      en: 'Clara Finch',
    },
    shortDescription: {
      ua: 'Про культуру фільтр-кави, малі обсмажувальні та архітектуру затишних закладів.',
      en: 'On filter coffee craft, independent roasters, and the architecture of neighborhood cafés.',
    },
    fullDescription: {
      ua: 'Книга-розмова з бариста, архітекторами та власниками сімейних кав’ярень з Лісабона, Відня, Праги та Львова. Містить практичні поради щодо заварювання вдома.',
      en: 'Conversations with baristas, architects, and café owners across Lisbon, Vienna, Prague, and Lviv — complete with home pour-over guides.',
    },
    genre: {
      ua: 'Гастрономія і дизайн',
      en: 'Culture & Design',
    },
    publisher: {
      ua: 'Основи',
      en: 'Osnovy Publishing',
    },
    year: 2025,
    pages: 248,
    price: 540,
    coverStyle: {
      bg: '#C89D6C',
      accent: '#2A1C16',
      ink: '#2A1C16',
      motif: 'compass',
    },
  },
  {
    id: 'winter-library-notes',
    title: {
      ua: 'Нотатки зимової бібліотеки',
      en: 'Notes from a Winter Library',
    },
    author: {
      ua: 'Юрій Іздрик',
      en: 'Yuriy Izdryk',
    },
    shortDescription: {
      ua: 'Короткі філософські фрагменти й вірші про світло лампи, сніг і тишу вечорів.',
      en: 'Brief philosophical fragments and poems on lamplight, snowfall, and quiet evenings.',
    },
    fullDescription: {
      ua: 'Збірка афористичної прози та поезії у твердій тканинній обкладинці. Книга створена для тих вечорів, коли за вікном сутінки, а поруч стоїть гарячий чай.',
      en: 'Linen-bound collection of aphorisms and verse crafted for dusk hours beside a warm cup of tea and a brass reading lamp.',
    },
    genre: {
      ua: 'Поезія і фрагменти',
      en: 'Poetry & Prose',
    },
    publisher: {
      ua: 'Meridian Czernowitz',
      en: 'Meridian Czernowitz',
    },
    year: 2024,
    pages: 176,
    price: 360,
    coverStyle: {
      bg: '#23201E',
      accent: '#C97B5D',
      ink: '#FAF7F2',
      motif: 'horizon',
    },
  },
];
