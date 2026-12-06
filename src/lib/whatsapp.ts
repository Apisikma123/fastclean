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
 * Mengembalikan null bila nomor resmi belum dikonfigurasi.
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
