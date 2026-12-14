"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { LazyImage } from "@/components/lazy-image";
import { siteName } from "@/lib/site";
import portfolioTabs from "./portfolio-data.json";
import "yet-another-react-lightbox/styles.css";
import YALightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/plugins/captions.css";
import Captions from "yet-another-react-lightbox/plugins/captions";

import { SectionHeading } from "./section-heading";
import { FadeIn } from "./fade-in";

export function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const currentItems = portfolioTabs[activeIndex].items;

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    const count = portfolioTabs.length;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % count;
        break;
      case "ArrowLeft":
        next = (index + count - 1) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  }

  const slides = currentItems.map((item) => ({
    src: item.src,
    alt: item.alt,
    title: item.label,
    description: `Пример работы · ${siteName}`,
  }));

  return (
    <section
      id="portfolio"
      className="py-24 px-4 sm:px-6 bg-ink-900/30"
      aria-labelledby="portfolio-heading"
    >
      <FadeIn className="max-w-6xl">
        <SectionHeading
          id="portfolio-heading"
          label="Наши работы"
          title="Примеры работ"
          description="Посмотрите на результаты нашей работы. Нажмите на фото для просмотра."
        />

        {/* Tabs */}
        <div
          className="flex gap-1 flex-wrap justify-center mb-10"
          role="tablist"
          aria-label="Категории работ"
        >
          {portfolioTabs.map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`portfolio-tab-${tab.id}`}
              aria-controls={`portfolio-panel-${tab.id}`}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              tabIndex={activeIndex === index ? 0 : -1}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              aria-selected={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 ${
                activeIndex === index
                  ? "bg-primary-500 text-ink-950 shadow-lg shadow-primary-500/20"
                  : "bg-ink-800/60 text-ink-300 hover:text-white hover:bg-ink-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {portfolioTabs.map((tab, index) => (
          <div
            key={tab.id}
            id={`portfolio-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`portfolio-tab-${tab.id}`}
            hidden={activeIndex !== index}
            className={
              activeIndex === index
                ? "grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4"
                : "hidden"
            }
          >
            {activeIndex === index &&
              tab.items.map((item, idx) => (
                <button
                  key={item.src}
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Открыть: ${item.alt}`}
                  className="photo-grid-item aspect-[4/3] relative focus:outline-none focus:ring-2 focus:ring-primary-500 text-left"
                >
                  <LazyImage
                    fill
                    src={item.src}
                    alt={item.alt}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <span className="text-white text-xs font-medium">
                      {item.label}
                    </span>
                  </div>
                </button>
              ))}
          </div>
        ))}
      </FadeIn>

      <YALightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={slides}
        carousel={{ preload: 0 }}
        plugins={[Captions]}
      />
    </section>
  );
}
