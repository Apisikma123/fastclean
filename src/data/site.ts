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
    image: "/images/service-rumah.webp",
    imageAlt:
      "Ruang keluarga modern yang bersih, rapi, dan terang bersama layanan Fastclean",
  },
  about: {
    headline: "Tentang Fastclean",
    description:
      "Fastclean menyediakan jasa cleaning service untuk kebutuhan rumah tangga, kost, apartemen, perkantoran, hingga pelaku bisnis di Semarang dan sekitarnya dengan standar kerja yang rapi dan komunikatif.",
    image: "/images/service-rumah.webp",
    imageAlt: "Interior ruang tamu modern yang bersih dan tertata rapi",
  },
  contact: {
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "62895703223563",
    whatsappDisplay: "+62 895-7032-23563",
    areaLabel: "Semarang dan sekitarnya",
    socials: [
      {
        platform: "Instagram",
        handle: "@fastclean.semarang",
        url: "https://www.instagram.com/fastclean.semarang/",
      },
      {
        platform: "TikTok",
        handle: "@fastclean_smg",
        url: "https://www.tiktok.com/@fastclean_smg",
      },
      {
        platform: "Facebook",
        handle: "Fast Cleaning",
        url: "https://www.facebook.com/search/top/?q=Fast%20Cleaning",
      },
    ] as SocialLink[],
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Booking", href: "#booking" },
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
