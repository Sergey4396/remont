import { About } from "@/components/About";
import { BookingProvider } from "@/components/BookingProvider";
import { Calculator } from "@/components/Calculator";
import { Contacts } from "@/components/Contacts";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { MobileBar } from "@/components/MobileBar";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { RevealObserver } from "@/components/RevealObserver";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { Team } from "@/components/Team";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: site.legalName,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/hero.webp`,
  telephone: site.phone,
  email: site.email,
  priceRange: "₽₽",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Нижняя Сыромятническая, 10, стр. 4",
    addressLocality: "Москва",
    addressCountry: "RU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 55.7527,
    longitude: 37.6722,
  },
  areaServed: "Москва и Московская область",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "20:00",
    },
  ],
  sameAs: [site.telegram],
};

export default function HomePage() {
  return (
    <BookingProvider>
      <RevealObserver />
      <Header />

      <main>
        <Hero />
        <Marquee />
        <Services />
        <Process />
        <Calculator />
        <Projects />
        <About />
        <Team />
        <Reviews />
        <Faq />
        <Contacts />
      </main>

      <Footer />
      <MobileBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </BookingProvider>
  );
}
