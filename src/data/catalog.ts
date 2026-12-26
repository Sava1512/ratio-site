import { formatPrice, numericEstimateOf, priceItems } from './pricing';

export const siteConfig = {
  brand: 'RATIO',
  workingTitleNote: 'Рабочее название — может быть обновлено в одном файле catalog.ts',
  tagline: 'Независимая инженерная мастерская по портативным игровым системам',
  city: 'Санкт-Петербург',
  district: 'Васильевский остров (м. Приморская / м. Горный институт)',
  deliveryNote: 'Яндекс Доставка по СПб, СДЭК и Авито Доставка по России',
  experienceNote: 'Работа с 2016 года · прямой контакт с мастером',
  region: 'вся Россия (дистанционно)',
  coordinates: '59.93° N / 30.33° E',
  telegramUrl: 'https://t.me/ratio_lab',
  telegramHandle: '@ratio_lab',
  avitoUrl: '',
  // Переключатель временной паузы приёма техники (единая точка управления)
  intakePaused: false,
  intakePauseMessage: 'Очный приём в Санкт-Петербурге временно приостановлен. Дистанционная настройка по РФ и запись в очередь — в Telegram.',
  remoteAvailable: true,
  localAvailable: true,
  yandexMetrikaId: '' // Заполнить при публикации
};

export type DeviceGroup = 'primary' | 'handheld' | 'other';

export interface DeviceItem {
  slug: string;
  name: string;
  shortName: string;
  group: DeviceGroup;
  summary: string;
  revisions: string[];
  typicalTasks: string[];
}

export const deviceGroups: Record<DeviceGroup, string> = {
  primary: 'x86-консоли (SteamOS / Windows)',
  handheld: 'Android- и Linux-консоли',
  other: 'Nintendo и Sony'
};

export const devices: DeviceItem[] = [
  {
    slug: 'steam-deck',
    name: 'Steam Deck',
    shortName: 'Steam Deck',
    group: 'primary',
    summary: 'Апгрейд SSD, Dual-boot SteamOS и Windows 11, замена АКБ, ТО охлаждения, стики, диагностика и дистанционная настройка.',
    revisions: ['LCD 64 / 256 / 512 GB', 'OLED 512 GB / 1 TB'],
    typicalTasks: ['Windows / Dual-boot', 'Замена SSD до 1–2 ТБ', 'Замена аккумулятора', 'Дистанционная настройка ПО']
  },
  {
    slug: 'rog-ally',
    name: 'ASUS ROG Ally / Ally X',
    shortName: 'ROG Ally',
    group: 'primary',
    summary: 'Настройка Windows и Bazzite/SteamOS, оптимизация драйверов и питания, замена накопителя, профилактическое обслуживание и ремонт узлов.',
    revisions: ['ROG Ally Z1 / Z1 Extreme', 'ROG Ally X'],
    typicalTasks: ['Переустановка Windows / Bazzite', 'Апгрейд SSD 2230 / 2280', 'Чистка и термоинтерфейс']
  },
  {
    slug: 'legion-go',
    name: 'Lenovo Legion Go',
    shortName: 'Legion Go',
    group: 'primary',
    summary: 'Настройка системы и контроллеров, апгрейд накопителя, диагностика, профилактика охлаждения и дистанционное сопровождение.',
    revisions: ['Legion Go 512 GB / 1 TB'],
    typicalTasks: ['Настройка ПО и драйверов', 'Замена SSD', 'Профилактическое ТО']
  },
  {
    slug: 'msi-claw',
    name: 'MSI Claw',
    shortName: 'MSI Claw',
    group: 'primary',
    summary: 'Программная оптимизация, обновление BIOS и драйверов, обслуживание системы охлаждения и диагностика.',
    revisions: ['Claw A1M'],
    typicalTasks: ['Оптимизация Windows', 'ТО охлаждения']
  },
  {
    slug: 'gpd',
    name: 'GPD',
    shortName: 'GPD',
    group: 'primary',
    summary: 'Настройка Windows и SteamOS/Bazzite, драйверы, перенос систем, замена накопителей и аккуратный ремонт всех моделей GPD.',
    revisions: ['Все модели GPD Win'],
    typicalTasks: ['Настройка Windows / SteamOS', 'Замена SSD', 'ТО охлаждения и ремонт']
  },
  {
    slug: 'ayaneo',
    name: 'AYANEO',
    shortName: 'AYANEO',
    group: 'primary',
    summary: 'Индивидуальная настройка Windows- и Android-консолей AYANEO, драйверы, перенос систем, апгрейд накопителя и обслуживание.',
    revisions: ['Все модели AYANEO'],
    typicalTasks: ['Настройка Windows / Android', 'Замена SSD', 'Диагностика и ТО']
  },
  {
    slug: 'retroid-pocket',
    name: 'Retroid Pocket',
    shortName: 'Retroid Pocket',
    group: 'handheld',
    summary: 'Настройка единой оболочки (Daijisho / ES-DE), эмуляторов, профилей управления и оптимизация под Android.',
    revisions: ['Все модели Retroid'],
    typicalTasks: ['Дистанционная настройка', 'Библиотеки и лаунчер']
  },
  {
    slug: 'anbernic',
    name: 'Anbernic',
    shortName: 'Anbernic',
    group: 'handheld',
    summary: 'Подбор и настройка стабильных оболочек (muOS / Knulli / ES-DE), разметка карт памяти и оптимизация эмуляторов.',
    revisions: ['Все серии XX и RG'],
    typicalTasks: ['Настройка ОС и карт памяти', 'Дистанционное сопровождение']
  },
  {
    slug: 'ayn-odin',
    name: 'AYN Odin',
    shortName: 'AYN Odin',
    group: 'handheld',
    summary: 'Тонкая настройка Android-оболочек, эмуляторов, шейдеров и раскладок управления для любых моделей AYN.',
    revisions: ['Все модели AYN Odin'],
    typicalTasks: ['Настройка эмуляторов', 'Удалённая настройка']
  },
  {
    slug: 'trimui-miyoo',
    name: 'TrimUI / Miyoo / R36S',
    shortName: 'TrimUI / Miyoo',
    group: 'handheld',
    summary: 'Замена стоковых карт памяти на надёжные, установка чистых оболочек и аккуратное структурирование библиотек.',
    revisions: ['TrimUI', 'Miyoo', 'R36S', 'Powkiddy'],
    typicalTasks: ['Чистая настройка ОС', 'Настройка библиотеки']
  },
  {
    slug: 'nintendo-switch',
    name: 'Nintendo Switch',
    shortName: 'Switch',
    group: 'other',
    summary: 'Обслуживание, диагностика, замена аккумулятора, разъёмов и стиков, программная настройка и консультации.',
    revisions: ['v1 / v2', 'Lite', 'OLED'],
    typicalTasks: ['Диагностика и ремонт', 'Замена АКБ и стиков', 'ТО охлаждения']
  },
  {
    slug: 'nintendo-3ds',
    name: 'Nintendo 3DS',
    shortName: '3DS',
    group: 'other',
    summary: 'Восстановление, настройка программной среды, замена аккумуляторов и профилактика.',
    revisions: ['3DS / XL', 'New 3DS / XL', '2DS'],
    typicalTasks: ['Настройка ПО', 'Замена АКБ и обслуживание']
  },
  {
    slug: 'ps-vita',
    name: 'PS Vita / PSP',
    shortName: 'PS Vita / PSP',
    group: 'other',
    summary: 'Программная настройка, замена накопителей/адаптеров, обслуживание и восстановление работы.',
    revisions: ['PS Vita 1000 / 2000', 'PSP 1000 / 2000 / 3000'],
    typicalTasks: ['Настройка ПО', 'Диагностика и ТО']
  }
];

export type PriceModel = 'fixed' | 'from' | 'range' | 'custom' | 'example';

export interface ServiceItem {
  id: string;
  slug: string;
  deviceSlugs: string[];
  name: string;
  shortName: string;
  priceModel: PriceModel;
  priceLabel: string;
  numericEstimate: number; // 0 = индивидуальная оценка
  term: string;
  remote: boolean;
  summary: string;
  result: string;
  steps: string[];
  factors: string[];
  partsNote: string;
}

export const priceModelLabels: Record<PriceModel, string> = {
  fixed: 'фиксированная',
  from: 'минимальная',
  range: 'диапазон',
  custom: 'индивидуальная оценка',
  example: 'пример из кейса'
};

export const services: ServiceItem[] = [
  {
    id: 'windows',
    slug: 'windows',
    deviceSlugs: ['steam-deck', 'rog-ally', 'legion-go', 'msi-claw', 'gpd', 'ayaneo'],
    name: 'Установка Windows / Dual-boot',
    shortName: 'Windows / Dual-boot',
    priceModel: 'fixed',
    priceLabel: formatPrice('dualBoot'),
    numericEstimate: numericEstimateOf('dualBoot'),
    term: priceItems.dualBoot.term || '1 день',
    remote: true,
    summary: 'Разметка накопителя, чистая установка Windows 11 рядом со SteamOS, драйверы APU/звука/Wi-Fi и проверка работы управления.',
    result: 'Две независимые системы с удобным меню выбора при включении и проверенным выходом из сна.',
    steps: [
      'Проверка модели, BIOS и свободного пространства накопителя',
      'Безопасная разметка SSD под вторую ОС',
      'Установка Windows 11 и актуальных драйверов',
      'Настройка контроллера, звука, Wi-Fi и загрузочного меню',
      'Проверка переключения между системами и памятка владельцу'
    ],
    factors: [
      'Объём и состояние текущего SSD',
      'Нужен ли перенос данных или чистая установка',
      'Настройка дополнительных лаунчеров и профилей питания'
    ],
    partsNote: 'Запчасти не требуются. Windows 11 ставится с вашей лицензией или без активации — на ваш выбор.'
  },
  {
    id: 'ssd-upgrade',
    slug: 'ssd-upgrade',
    deviceSlugs: ['steam-deck', 'rog-ally', 'legion-go', 'gpd', 'ayaneo'],
    name: 'Замена SSD (апгрейд памяти)',
    shortName: 'Замена SSD',
    priceModel: 'from',
    priceLabel: formatPrice('ssdUpgrade'),
    numericEstimate: numericEstimateOf('ssdUpgrade'),
    term: priceItems.ssdUpgrade.term || '1 день',
    remote: false,
    summary: 'Аккуратная разборка, замена NVMe 2230/2280, перенос системы или чистая установка SteamOS/Windows. Сам накопитель учитывается отдельно.',
    result: 'Рабочий накопитель увеличенного объёма с проверенной загрузкой, скоростями и аккуратной сборкой корпуса.',
    steps: [
      'Входной осмотр и фиксация исходного состояния',
      'Аккуратная разборка и отключение аккумулятора',
      'Установка нового NVMe с проверкой термопрокладки/экрана',
      'Клонирование системы или чистая установка ОС',
      'Финальный тест температур, звука, кнопок и загрузки'
    ],
    factors: [
      'Требуется ли перенос данных или Dual-boot',
      'Совмещение с чисткой системы охлаждения и заменой термоинтерфейса',
      'Форм-фактор накопителя и необходимость адаптера'
    ],
    partsNote: 'SSD NVMe и термоматериалы оплачиваются отдельно по фактической стоимости.'
  },
  {
    id: 'battery-replacement',
    slug: 'battery-replacement',
    deviceSlugs: ['steam-deck', 'rog-ally', 'legion-go', 'nintendo-switch', 'nintendo-3ds', 'ps-vita'],
    name: 'Замена аккумулятора',
    shortName: 'Замена АКБ',
    priceModel: 'range',
    priceLabel: formatPrice('batteryReplacement'),
    numericEstimate: numericEstimateOf('batteryReplacement'),
    term: priceItems.batteryReplacement.term || '1–2 дня',
    remote: false,
    summary: 'Безопасный демонтаж штатного аккумулятора, установка новой батареи, контроль зарядки и автономности.',
    result: 'Стабильное питание без внезапных отключений и деградировавшего ресурса, проверенные циклы зарядки.',
    steps: [
      'Оценка состояния текущей АКБ и контроллера питания',
      'Обесточивание и аккуратный демонтаж без деформации корпуса/экрана',
      'Установка новой батареи и контроль креплений',
      'Проверка тока заряда и автономности под нагрузкой'
    ],
    factors: [
      'Сложность демонтажа конкретной модели',
      'Необходимость сопутствующего ТО охлаждения'
    ],
    partsNote: 'Новый аккумулятор оплачивается отдельно.'
  },
  {
    id: 'remote-setup',
    slug: 'remote-setup',
    deviceSlugs: ['steam-deck', 'rog-ally', 'legion-go', 'msi-claw', 'gpd', 'ayaneo', 'retroid-pocket', 'anbernic', 'ayn-odin', 'trimui-miyoo', 'nintendo-switch', 'nintendo-3ds', 'ps-vita'],
    name: 'Дистанционная программная настройка',
    shortName: 'Удалённая настройка',
    priceModel: 'from',
    priceLabel: formatPrice('remoteBase'),
    numericEstimate: numericEstimateOf('remoteBase'),
    term: priceItems.remoteBase.term || '1 день',
    remote: true,
    summary: 'Пошаговая онлайн-настройка для владельцев по всей России: оболочки, эмуляторы, профили питания, драйверы и Dual-boot.',
    result: 'Настроенное устройство без отправки в другой город и краткая инструкция, как поддерживать систему дальше.',
    steps: [
      'Короткий разбор задачи и версии системы / ПО в Telegram',
      'Подготовка списка файлов и шагов',
      'Онлайн-сессия (по одноразовому коду) или сопровождение по чек-листу',
      'Проверка работы и ответы на вопросы после настройки'
    ],
    factors: [
      'Количество настраиваемых платформ и оболочек',
      'Наличие Windows / Dual-boot или сложных эмуляторов'
    ],
    partsNote: 'Запчасти не требуются. Возможна рекомендация по выбору надёжной карты памяти.'
  },
  {
    id: 'cooling-to',
    slug: 'cooling-service',
    deviceSlugs: ['steam-deck', 'rog-ally', 'legion-go', 'msi-claw', 'gpd', 'ayaneo', 'nintendo-switch'],
    name: 'ТО охлаждения и чистка',
    shortName: 'ТО охлаждения',
    priceModel: 'fixed',
    priceLabel: formatPrice('coolingService'),
    numericEstimate: numericEstimateOf('coolingService'),
    term: priceItems.coolingService.term || '1 день',
    remote: false,
    summary: 'Очистка радиатора и кулера, замена термоинтерфейса на качественный состав, проверка температур под нагрузкой.',
    result: 'Сниженный шум вентилятора и стабильные температуры без троттлинга в тяжёлых играх.',
    steps: [
      'Замер исходных температур и шума',
      'Разборка, очистка пыли и старого состава',
      'Нанесение нового термоинтерфейса',
      'Контрольный прогон под нагрузкой'
    ],
    factors: ['Состояние радиатора и степень загрязнения', 'Совмещение с апгрейдом SSD или АКБ'],
    partsNote: 'Расходные материалы высокого класса (например, фазовый переход) оговариваются отдельно.'
  },
  {
    id: 'sticks-hall-effect',
    slug: 'sticks-hall-effect',
    deviceSlugs: ['steam-deck', 'rog-ally', 'legion-go', 'gpd', 'ayaneo', 'retroid-pocket', 'anbernic', 'ayn-odin', 'nintendo-switch', 'nintendo-3ds', 'ps-vita'],
    name: 'Замена стиков (в т.ч. Hall Effect)',
    shortName: 'Стики / Hall Effect',
    priceModel: 'custom',
    priceLabel: formatPrice('sticksHallEffect'),
    numericEstimate: numericEstimateOf('sticksHallEffect'),
    term: priceItems.sticksHallEffect.term || '1 день',
    remote: false,
    summary: 'Устранение дрифта: замена штатных стиков или установка магнитных модулей Hall Effect с калибровкой мёртвых зон.',
    result: 'Точный отклик без дрифта и проверенная калибровка стиков в системе и играх.',
    steps: [
      'Проверка дрифта, отклика и состояния шлейфов',
      'Аккуратная разборка и замена модулей стиков',
      'Калибровка центра и крайних положений в системе',
      'Контрольный тест перед выдачей'
    ],
    factors: [
      'Тип модуля (штатный или магнитный Hall Effect)',
      'Необходимость замены одного или обоих стиков',
      'Состояние разъёмов и шлейфов внутри корпуса'
    ],
    partsNote: 'Сами модули стиков согласуются и оплачиваются отдельно до начала работы.'
  },
  {
    id: 'diagnostics',
    slug: 'diagnostics',
    deviceSlugs: ['steam-deck', 'rog-ally', 'legion-go', 'msi-claw', 'gpd', 'ayaneo', 'retroid-pocket', 'anbernic', 'ayn-odin', 'trimui-miyoo', 'nintendo-switch', 'nintendo-3ds', 'ps-vita'],
    name: 'Диагностика и сложный ремонт',
    shortName: 'Диагностика / ремонт',
    priceModel: 'custom',
    priceLabel: `${formatPrice('diagnostics')} (0 ₽ при ремонте)`,
    numericEstimate: numericEstimateOf('diagnostics'),
    term: 'от 2 дней',
    remote: false,
    summary: 'Поиск неисправностей питания, разъёмов Type-C, дрифта стиков, кнопок, последствий падения или залития.',
    result: 'Понятный технический диагноз и точная смета, согласованная до начала ремонта.',
    steps: [
      'Фиксация жалоб и внешнего состояния',
      'Визуальный осмотр и диагностика узлов',
      'Согласование сметы, сроков и стоимости деталей',
      'Ремонт, тестирование и выдача с комментариями'
    ],
    factors: [
      'Характер неисправности и следы прошлого ремонта',
      'Доступность оригинальных или проверенных комплектующих'
    ],
    partsNote: 'Запчасти согласуются и учитываются отдельно.'
  }
];

export function formatRub(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
}
