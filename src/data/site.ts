export interface NavItem {
  label: string;
  href: string;
}

export interface AdvantageItem {
  id: "responsif" | "detail" | "bersih" | "wangi";
  title: string;
  description: string;
}

export interface SocialLink {
  platform: "Instagram" | "TikTok" | "Facebook";
  handle: string;
  url: string | null;
}

export const SITE_CONFIG = {
  brandName: "FASTCLEAN",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://fastclean.my.id").replace(/\/+$/, ""),
  tagline: "Jasa Cleaning Service Profesional Semarang",
  serviceArea: "Semarang dan sekitarnya",
  description:
    "Solusi cleaning service profesional untuk rumah, kost, apartemen, hingga perkantoran di Semarang dan sekitarnya.",
  hero: {
    eyebrow: "Semarang dan sekitarnya",
    headline: "Rumah Bersih, Nyaman, dan Wangi Bersama Fastclean.",
    subheadline:
      "Solusi cleaning service profesional untuk rumah, kost, apartemen, hingga perkantoran di Semarang dan sekitarnya.",
    primaryCta: "Chat WhatsApp",
    secondaryCta: "Lihat Layanan",
    image: "/images/service-rumah.jpg",
    imageAlt:
      "Ruang keluarga modern yang bersih, rapi, dan terang bersama layanan Fastclean",
  },
  about: {
    headline: "Tentang Fastclean",
    description:
      "Fastclean menyediakan jasa cleaning service untuk kebutuhan rumah tangga, kost, apartemen, perkantoran, hingga pelaku bisnis di Semarang dan sekitarnya dengan standar kerja yang rapi dan komunikatif.",
    image: "/images/hero-cleaning.jpg",
    imageAlt: "Interior ruang tamu modern yang bersih dan tertata rapi",
  },
  contact: {
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281807539727",
    whatsappDisplay: "0818-0753-9727",
    areaLabel: "Semarang dan sekitarnya",
    socials: [
      {
        platform: "Instagram",
        handle: "@fastclean.semaran",
        url: "https://www.instagram.com/fastclean.semaran/",
      },
      { platform: "TikTok", handle: "@fastclean (segera)", url: null },
      { platform: "Facebook", handle: "Fastclean (segera)", url: null },
    ] as SocialLink[],
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Kontak", href: "#kontak" },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: "responsif",
    title: "Responsif",
    description: "Pelayanan cepat dan komunikatif.",
  },
  {
    id: "detail",
    title: "Detail",
    description: "Membersihkan area dengan teliti.",
  },
  {
    id: "bersih",
    title: "Bersih",
    description: "Mengutamakan hasil kebersihan.",
  },
  {
    id: "wangi",
    title: "Wangi",
    description: "Suasana ruangan lebih segar dan nyaman.",
  },
];
