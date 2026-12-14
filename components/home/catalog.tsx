import { JSX } from "react";
import {
  Gift,
  Image as ImageIcon,
  Wand2,
  Frame,
  Camera,
  Layers,
  Folder,
  Printer,
  PenLine,
  FileText,
  ScanLine,
  Keyboard,
  FileStack,
} from "lucide-react";

type Service = {
  desc: string;
  title: string;
  icon: JSX.Element;
  link: { href: string; label: string };
};

export const services: Service[] = [
  {
    icon: <FileText />,
    title: "Ксерокопия и печать",
    desc: "Ч/б и цветная ксерокопия, печать с флешки и телефона в несколько кликов.",
    link: {
      href: "/blog/kserokopiya-dokumentov",
      label: "Как подготовить документы",
    },
  },
  {
    icon: <Camera />,
    title: "Фото на документы",
    desc: "Любой формат. Возможна подставка форменной одежды, ретушь и коррекция.",
    link: {
      href: "/blog/foto-na-dokumenty-nashi-standarty",
      label: "Как проходит съёмка",
    },
  },
  {
    icon: <Printer />,
    title: "Цветная печать",
    desc: "Бумага на выбор: неоновая, самоклеящаяся, глянцевая и матовая фотобумага.",
    link: {
      href: "/blog/pechat-s-telefona-fleshki",
      label: "Как отправить файл",
    },
  },
  {
    icon: <ScanLine />,
    title: "Сканирование",
    desc: "Отправим документ на телефон, мессенджер или e-mail в нужном формате.",
    link: {
      href: "/blog/kak-skhranit-semeynyy-fotoarkhiv",
      label: "Как оцифровать фотографии",
    },
  },
  {
    icon: <ImageIcon />,
    title: "Визитки и баннеры",
    desc: "Разработаем уникальный дизайн визиток. Печатаем малые и большие тиражи. При заказе 1000, 2000 или 3000 штук цена за визитку ниже. Делаем вывески и баннеры любого размера.",
    link: {
      href: "/blog/vizitki-gorlovka",
      label: "Как выбрать бумагу и дизайн",
    },
  },
  {
    icon: <Gift />,
    title: "Магниты и сувениры",
    desc: "Магниты, 3D-стикеры и календари с вашими фотографиями на память.",
    link: {
      href: "/blog/suvenir-nakleyki-kruzhki-futbolki",
      label: "Что можно напечатать",
    },
  },
  {
    icon: <Layers />,
    title: "Ламинирование",
    desc: "Защищаем документы, фото, объявления плёнкой любого формата.",
    link: {
      href: "/blog/laminirovanie-zachem-i-kogda",
      label: "Как выбрать плёнку",
    },
  },
  {
    icon: <Wand2 />,
    title: "Обработка фотографий",
    desc: "Реставрация, ретушь, восстановление, цветокоррекция и увеличение фото.",
    link: {
      href: "/blog/vosstanovlenie-starykh-fotografiy",
      label: "Как восстановить снимок",
    },
  },
  {
    icon: <Keyboard />,
    title: "Набор текста",
    desc: "Быстрый профессиональный набор текстов, объявлений, заявлений.",
    link: { href: "#contacts", label: "Обсудить набор текста" },
  },
];

export const storeItemsWithIcons = [
  { label: "Канцтовары", icon: <PenLine /> },
  { label: "Обложки на документы", icon: <Folder /> },
  { label: "Фоторамки", icon: <Frame /> },
  { label: "Фотоальбомы", icon: <Camera /> },
  { label: "Бумага для принтера", icon: <FileStack /> },
];
