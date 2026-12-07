export interface BookingPayload {
  fullName: string;
  whatsapp: string;
  service: string;
  address: string;
  date: string;
  time: string;
  mapsUrl: string;
  notes: string;
}

export interface BookingValidationErrors {
  fullName?: string;
  whatsapp?: string;
  service?: string;
  address?: string;
  date?: string;
  time?: string;
}

/**
 * Menghasilkan tanggal lokal hari ini dalam format YYYY-MM-DD.
 */
export function getLocalTodayIso(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Membersihkan nomor telepon menjadi digit internasional (contoh: 0812... -> 62812...).
 */
export function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("8")) {
    return `62${digits}`;
  }
  return digits;
}

/**
 * Membuat tautan WhatsApp click-to-chat langsung ke admin Fastclean.
 */
export function buildDirectChatUrl(
  adminPhoneRaw: string,
  serviceName?: string,
): string | null {
  const cleanAdmin = normalizeIndonesianPhone(adminPhoneRaw);
  if (!cleanAdmin) return null;

  const text = serviceName
    ? `Halo Fastclean, saya mau booking layanan ${serviceName}.`
    : "Halo Fastclean, saya ingin menanyakan layanan cleaning service di Semarang.";

  return `https://wa.me/${cleanAdmin}?text=${encodeURIComponent(text)}`;
}

export function validateBooking(
  payload: BookingPayload,
  validServiceNames: string[],
  todayIso: string = getLocalTodayIso(),
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = "Nama wajib diisi (minimal 2 karakter).";
  }

  const normalizedWa = normalizeIndonesianPhone(payload.whatsapp);
  if (!normalizedWa || normalizedWa.length < 10 || normalizedWa.length > 15) {
    errors.whatsapp = "Masukkan nomor WhatsApp yang valid.";
  }

  if (!payload.service || !validServiceNames.includes(payload.service)) {
    errors.service = "Pilih salah satu paket layanan.";
  }

  if (!payload.address.trim() || payload.address.trim().length < 5) {
    errors.address = "Alamat lengkap wajib diisi (minimal 5 karakter).";
  }

  if (!payload.date) {
    errors.date = "Tanggal layanan wajib dipilih.";
  } else if (payload.date < todayIso) {
    errors.date = "Tanggal tidak boleh memilih hari yang sudah lewat.";
  }

  if (!payload.time.trim()) {
    errors.time = "Jam layanan wajib diisi.";
  }

  return errors;
}

export function formatBookingDateId(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

export function buildBookingMessage(
  payload: BookingPayload,
  priceLabel: string,
): string {
  const mapsText = payload.mapsUrl.trim() || "-";
  const notesText = payload.notes.trim() || "-";
  const dateText = formatBookingDateId(payload.date);

  return [
    "*Form Pemesanan FASTCLEAN*",
    "",
    `*Nama* : ${payload.fullName.trim()}`,
    `*No WA* : ${payload.whatsapp.trim()}`,
    `*Paket* : ${payload.service}`,
    `*Estimasi Tarif* : ${priceLabel}`,
    `*Alamat lengkap* : ${payload.address.trim()}`,
    `*Tanggal* : ${dateText}`,
    `*Jam* : ${payload.time.trim()} WIB`,
    `*Share loc maps* : ${mapsText}`,
    `*Catatan* : ${notesText}`,
    "",
    "FASTCLEAN Customer Support",
    "https://fastclean.my.id/",
    "",
    "NB :",
    "- Mohon periksa kembali hasil pembersihan sebelum tim meninggalkan lokasi agar area yang terlewat dapat langsung dibersihkan di tempat.",
    "- Paket Rumah/Kontrakan, Kamar Kost, Kantor/Ruko, dan Apartemen ditujukan untuk pembersihan standar; untuk kerak membandel atau area khusus (tandon air, halaman, gudang) mohon konfirmasi Customer Service.",
    "- Jadwal berlaku setelah dikonfirmasi oleh Customer Service FASTCLEAN.",
  ].join("\n");
}

export function buildBookingWhatsAppUrl(
  adminPhoneRaw: string,
  message: string,
): string | null {
  const cleanAdmin = normalizeIndonesianPhone(adminPhoneRaw);
  if (!cleanAdmin) return null;
  return `https://wa.me/${cleanAdmin}?text=${encodeURIComponent(message)}`;
}
