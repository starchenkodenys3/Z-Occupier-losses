export const translations = {
  ua: {
    // Навигация (Tab Bar)
    tabHome: 'Головна',
    tabCalendar: 'Календар',
    tabSettings: 'Налаштування',
    tabAbout: 'Про проєкт',

    // Главная страница
    headerSubtitle: 'Генеральний штаб ЗС України інформує',
    headerTitle: 'Загальні бойові втрати російського окупанта',
    asOfDate: 'Станом на:',
    warDay: (day: number) => `${day}-й день війни`,

    // Настройки
    settingsTitle: 'Налаштування',
    languageSection: 'Вибір мови',
    interfaceLanguage: 'Мова інтерфейсу',
    themeSection: 'Вибір теми',
    darkTheme: 'Темна тема',
    themeDescription: 'Синьо-жовта / Червоно-чорна',
    resetSettings: 'Скинути налаштування за замовчуванням',

    // О приложении (About)
    aboutTitle: 'Про застосунок',
    projectDescTitle: 'Опис проєкту',
    projectDescText:
      'Застосунок відображає щоденну статистику бойових втрат ворога за офіційними даними Генерального штабу Збройних Сил України.',
    sourcesTitle: 'Джерела даних та посилання',
    sourceZsu: 'Генеральний штаб ЗСУ',
    developerTitle: 'Розробник',
    developerName: 'Денис Старченко',
    version: 'Версія 1.0.0',
  },
  en: {
    // Навигация (Tab Bar)
    tabHome: 'Home',
    tabCalendar: 'Calendar',
    tabSettings: 'Settings',
    tabAbout: 'About',

    // Главная страница
    headerSubtitle: 'The General Staff of the Armed Forces of Ukraine informs',
    headerTitle: 'Total combat losses of the Russian occupier',
    asOfDate: 'As of:',
    warDay: (day: number) => `Day ${day} of the war`,

    // Настройки
    settingsTitle: 'Settings',
    languageSection: 'Language',
    interfaceLanguage: 'Interface language',
    themeSection: 'Theme',
    darkTheme: 'Dark theme',
    themeDescription: 'Blue-Yellow / Red-Black',
    resetSettings: 'Reset to default settings',

    // О приложении (About)
    aboutTitle: 'About App',
    projectDescTitle: 'Project Description',
    projectDescText:
      'The application displays daily statistics of enemy combat losses according to official data from the General Staff of the Armed Forces of Ukraine.',
    sourcesTitle: 'Data Sources & Links',
    sourceZsu: 'General Staff of the Armed Forces of Ukraine',
    developerTitle: 'Developer',
    developerName: 'Denys Starchenko',
    version: 'Version 1.0.0',
  },
} as const;

export type TranslationKeys = keyof typeof translations.ua;
