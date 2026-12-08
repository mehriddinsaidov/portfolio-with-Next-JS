export const SITE_URL = "https://mehriddin-portfolio.vercel.app";

export const locales = ["tg", "ru", "en"];
export const defaultLocale = "tg";

export const localeNames = {
    tg: "Тоҷикӣ",
    ru: "Русский",
    en: "English",
};

export const ogLocales = {
    tg: "tg_TJ",
    ru: "ru_RU",
    en: "en_US",
};

export const isLocale = (value) => locales.includes(value);
