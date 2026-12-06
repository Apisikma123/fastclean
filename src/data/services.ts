export interface ServicePackage {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  priceAmount: number | null;
  priceUnit: string | null;
  duration: string;
  cleaners: string | null;
  includedTasks: string[];
}

export const SERVICES: ServicePackage[] = [
  {
    id: "rumah-kontrakan",
    slug: "rumah-kontrakan",
    name: "Rumah / Kontrakan",
    shortDescription:
      "Layanan pembersihan rumah atau kontrakan di Semarang dan sekitarnya.",
    image: "/images/service-rumah.webp",
    imageAlt: "Ruang keluarga rumah bersih dan wangi layanan jasa bersih rumah Semarang",
    priceAmount: 150000,
    priceUnit: "Harga mulai",
    duration: "2-5 jam",
    cleaners: "1-2 cleaner",
    includedTasks: [],
  },
  {
    id: "kamar-kost",
    slug: "kamar-kost",
    name: "Kamar Kost",
    shortDescription:
      "Pembersihan kamar kost agar ruang istirahat tetap rapi, bersih, dan nyaman.",
    image: "/images/service-kost.webp",
    imageAlt: "Kamar kost bersih dan rapi hasil layanan cleaning service Semarang Fastclean",
    priceAmount: 120000,
    priceUnit: "Harga mulai",
    duration: "1,5-2 jam",
    cleaners: null,
    includedTasks: [],
  },
  {
    id: "kantor-ruko",
    slug: "kantor-ruko",
    name: "Kantor / Ruko",
    shortDescription:
      "Pembersihan area kerja kantor dan ruko agar selalu tertata dan representatif.",
    image: "/images/service-kantor.webp",
    imageAlt: "Ruang kantor dan ruko tertata rapi layanan cleaning service Semarang",
    priceAmount: 150000,
    priceUnit: "Harga mulai",
    duration: "2-5 jam",
    cleaners: "1-2 cleaner",
    includedTasks: [],
  },
  {
    id: "apartemen",
    slug: "apartemen",
    name: "Apartemen",
    shortDescription:
      "Perawatan kebersihan unit apartemen agar tetap rapi, higienis, dan nyaman.",
    image: "/images/service-apartemen.webp",
    imageAlt: "Unit apartemen bersih dan terang layanan jasa bersih apartemen Semarang",
    priceAmount: 180000,
    priceUnit: "Harga mulai",
    duration: "2-2,5 jam",
    cleaners: "1 cleaner",
    includedTasks: [],
  },
  {
    id: "kamar-mandi",
    slug: "kamar-mandi",
    name: "Kamar Mandi",
    shortDescription:
      "Pembersihan khusus area kamar mandi agar bersih dan segar.",
    image: "/images/service-kamar-mandi.webp",
    imageAlt: "Kamar mandi dan toilet bersih bebas kerak layanan jasa cleaning kamar mandi",
    priceAmount: 100000,
    priceUnit: "Harga mulai",
    duration: "1-1,5 jam",
    cleaners: null,
    includedTasks: [],
  },
  {
    id: "lain-lain",
    slug: "lain-lain",
    name: "Lain-lain",
    shortDescription:
      "Layanan pembersihan area khusus sesuai kapasitas lokasi.",
    image: "/images/service-tandon.webp",
    imageAlt: "Tandon air bersih terawat layanan cleaning tandon air Semarang",
    imageClassName: "object-[center_22%]",
    priceAmount: null,
    priceUnit: "Menyesuaikan kapasitas",
    duration: "Menyesuaikan kapasitas",
    cleaners: null,
    includedTasks: ["Tandon air", "Halaman rumah", "Gudang"],
  },
];

export function formatRupiah(amount: number | null): string {
  if (amount === null) {
    return "Sesuai kapasitas";
  }
  return `Rp${new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}
