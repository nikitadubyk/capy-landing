import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";
import {
  absoluteUrl,
  businessName,
  homeDescription,
  schedule,
  businessId,
  city,
  streetAddress,
  coordinates,
} from "@/lib/site";
import { services } from "@/components/home/catalog";
import { Navbar } from "@/components/home/navbar";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { Portfolio } from "@/components/home/portfolio";
import { AppSection } from "@/components/home/app-section";
import { StoreSection } from "@/components/home/store-section";
import { Contacts } from "@/components/home/contacts";
import { Footer } from "@/components/home/footer";

export const metadata = pageMetadata("home");

export default function HomePage() {
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    url: absoluteUrl("/"),
    name: businessName,
    description: homeDescription,
    image: absoluteUrl("/design/1.jpg"),
    address: {
      "@type": "PostalAddress",
      addressCountry: "UA",
      addressLocality: city,
      streetAddress,
    },
    geo: { "@type": "GeoCoordinates", ...coordinates },
    openingHoursSpecification: schedule
      .filter(({ opens }) => opens)
      .map(({ dayOfWeek, opens, closes }) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek,
        opens,
        closes,
      })),
    priceRange: "₽",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Услуги копицентра",
      itemListElement: services.map(({ title }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: title },
      })),
    },
  };

  return (
    <>
      <JsonLd data={business} />
      <main>
        <Navbar />
        <Hero />
        <Services />
        <Portfolio />
        <AppSection />
        <StoreSection />
        <Contacts />
        <Footer />
      </main>
    </>
  );
}
