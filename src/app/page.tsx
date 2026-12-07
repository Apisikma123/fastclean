import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import { BRAND_KIT } from "@/data/brand";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { normalizeIndonesianPhone } from "@/lib/whatsapp";

export default function HomePage() {
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/`;
  const cleanWa = normalizeIndonesianPhone(SITE_CONFIG.contact.whatsappNumber);
  const phoneIntl = cleanWa ? `+${cleanWa}` : undefined;
  const socialUrls = SITE_CONFIG.contact.socials
    .map((s) => s.url)
    .filter((u): u is string => Boolean(u));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${canonicalUrl}#localbusiness`,
    name: SITE_CONFIG.brandName,
    description:
      "Jasa cleaning service profesional di Semarang dan sekitarnya untuk rumah, kontrakan, kamar kost, kantor, ruko, apartemen, kamar mandi, dan area lainnya.",
    url: canonicalUrl,
    logo: `${SITE_CONFIG.siteUrl}${BRAND_KIT.assets.logoPrimary}`,
    image: `${SITE_CONFIG.siteUrl}/og-fastclean.png`,
    ...(phoneIntl ? { telephone: phoneIntl } : {}),
    ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
    priceRange: "Rp100.000 - Rp180.000",
    areaServed: {
      "@type": "City",
      name: "Semarang",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Semarang",
        addressRegion: "Jawa Tengah",
        addressCountry: "ID",
      },
    },
    ...(phoneIntl
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone: phoneIntl,
            contactType: "customer service",
            areaServed: "ID",
            availableLanguage: "Indonesian",
          },
        }
      : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Paket Harga Layanan FASTCLEAN",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.shortDescription,
          areaServed: "Semarang dan sekitarnya",
        },
        ...(service.priceAmount !== null
          ? {
              priceSpecification: {
                "@type": "PriceSpecification",
                price: service.priceAmount,
                priceCurrency: "IDR",
              },
            }
          : {}),
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>
      <Navbar />
      <main id="konten-utama" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}
