// All deployments point search engines at the same public origin.
export const siteUrl = "https://www.kopicenter-gorlovka.ru";
export const siteName = "Копицентр Горловка";
export const businessName = "Копицентр на Центральном рынке";
export const city = "Горловка";
const street = "Изотова";
const house = "7";
export const streetAndHouse = `${street}, ${house}`;
export const streetAddress = `ул. ${streetAndHouse}`;
export const address = `${city}, ${streetAddress}`;
export const coordinates = { latitude: 48.2836, longitude: 38.0542 };
export const mapUrls = {
  google: `https://maps.google.com/?q=${city}+${street}+${house}`,
  yandex: `https://yandex.ru/maps/?text=${city}%2C%20улица%20${street}%2C%20${house}`,
};

export const botName = "capyprintbot";
export const managerName = "fotomail24";
export const vkName = "kopibara24";
export const botUrl = `https://t.me/${botName}`;
export const managerUrl = `https://t.me/${managerName}`;
export const vkMessageUrl = `https://vk.me/${vkName}`;

export const schedule = [
  {
    days: "Вторник – пятница",
    short: "Вт–пт",
    dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "13:30",
  },
  {
    days: "Суббота – воскресенье",
    short: "Сб–вс",
    dayOfWeek: ["Saturday", "Sunday"],
    opens: "08:00",
    closes: "12:00",
  },
  {
    days: "Понедельник",
    short: "Пн",
    dayOfWeek: ["Monday"],
    opens: null,
    closes: null,
  },
];

export function formatWorkingHours({
  opens,
  closes,
}: (typeof schedule)[number]) {
  return opens ? `${opens}–${closes}` : "Выходной";
}

export const hoursByDay = schedule.map(
  (entry) =>
    `${entry.short}${entry.opens ? " " : " — "}${formatWorkingHours(entry).toLowerCase()}`,
);
export const hours = hoursByDay.join(" · ");

export const homeTitle = "Копицентр в Горловке на Центральном рынке";
export const blogTitle = "Советы по печати и фотографии";
export const homeDescription = `${address}, Центральный рынок. Ксерокопия, фото на документы, визитки и печать с телефона через Telegram. ${hours}.`;
export const blogDescription =
  "Как подготовить фото, документы и макеты к печати, выбрать бумагу и оформить заказ в копицентре на Центральном рынке в Горловке.";

export const staticPages = {
  home: { path: "/", title: homeTitle, description: homeDescription },
  blog: { path: "/blog", title: blogTitle, description: blogDescription },
};

export function isStaticPage(slug: string): slug is keyof typeof staticPages {
  return Object.hasOwn(staticPages, slug);
}

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export const businessId = absoluteUrl("/#business");

export function postPath(slug: string) {
  return `/blog/${slug}` as const;
}

export function previewUrl(slug: string) {
  return absoluteUrl(`/preview/${slug}`);
}
