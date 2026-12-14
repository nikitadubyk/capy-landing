"use client";

import { useState } from "react";

const links = [
  { href: "#services", label: "Услуги" },
  { href: "#portfolio", label: "Примеры работ" },
  { href: "#app", label: "Заказ" },
  { href: "#store", label: "Товары" },
  { href: "#contacts", label: "Контакты" },
  { href: "/blog", label: "Блог" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-ink-950/95 backdrop-blur-md border-b border-ink-800/50"
    >
      <nav
        aria-label="Главное меню"
        className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16"
      >
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-ink-950 font-bold text-sm">
            К
          </span>
          <span className="text-white font-semibold text-lg leading-none">
            Копицентр
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-4 lg:gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="nav-link text-ink-300 hover:text-white text-sm transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contacts"
          className="hidden md:inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-400 text-ink-950 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Связаться
        </a>

        {/* Mobile burger */}
        <button
          aria-expanded={open}
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-2"
        >
          <div className="w-5 flex flex-col gap-1">
            <span
              className={`block h-px bg-white transition-all ${open ? "rotate-45 translate-y-1.5" : ""}`}
            />
            <span
              className={`block h-px bg-white transition-all ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-px bg-white transition-all ${open ? "-rotate-45 -translate-y-1.5 mt-[2px]" : ""}`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-ink-950 backdrop-blur-lg border-t border-ink-800/50 px-4 py-4">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="block py-3 text-ink-300 hover:text-white transition-colors border-b border-ink-800/30 text-sm"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
