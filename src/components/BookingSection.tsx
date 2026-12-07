"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { Copy, WarningCircle, WhatsappLogo } from "@phosphor-icons/react";
import { SERVICES, formatRupiah } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import {
  buildBookingMessage,
  buildBookingWhatsAppUrl,
  getLocalTodayIso,
  validateBooking,
  type BookingPayload,
  type BookingValidationErrors,
} from "@/lib/whatsapp";

const SERVICE_NAMES = SERVICES.map((s) => s.name);
const emptySubscribe = () => () => {};

const INITIAL_FORM: BookingPayload = {
  fullName: "",
  whatsapp: "",
  service: SERVICES[0].name,
  address: "",
  date: "",
  time: "09:00",
  mapsUrl: "",
  notes: "",
};

function getPriceLabel(serviceName: string): string {
  const pkg = SERVICES.find((s) => s.name === serviceName);
  if (!pkg) return "Sesuai kapasitas";
  if (pkg.priceAmount === null) return "Menyesuaikan kapasitas";
  return `Mulai ${formatRupiah(pkg.priceAmount)} (${pkg.duration})`;
}

export function BookingSection() {
  const [form, setForm] = useState<BookingPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [copied, setCopied] = useState(false);
  const todayIso = useSyncExternalStore(
    emptySubscribe,
    getLocalTodayIso,
    () => "",
  );

  useEffect(() => {
    const onSelect = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (name && SERVICE_NAMES.includes(name)) {
        setForm((prev) => ({ ...prev, service: name }));
        setErrors((prev) => ({ ...prev, service: undefined }));
      }
    };
    window.addEventListener("fastclean:select-service", onSelect);
    return () => window.removeEventListener("fastclean:select-service", onSelect);
  }, []);

  const update = <K extends keyof BookingPayload>(
    key: K,
    value: BookingPayload[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const priceLabel = getPriceLabel(form.service);
  const previewText = buildBookingMessage(
    {
      fullName: form.fullName || "[Nama lengkap]",
      whatsapp: form.whatsapp || "[Nomor WhatsApp]",
      service: form.service,
      address: form.address || "[Alamat lengkap]",
      date: form.date || "[Tanggal]",
      time: form.time || "[Jam]",
      mapsUrl: form.mapsUrl,
      notes: form.notes,
    },
    priceLabel,
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const minDate = todayIso || getLocalTodayIso();
    const errs = validateBooking(form, SERVICE_NAMES, minDate);

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const firstKey = Object.keys(errs)[0];
      document.getElementById(`booking-${firstKey}`)?.focus();
      return;
    }

    setErrors({});
    const msg = buildBookingMessage(form, priceLabel);
    const waUrl = buildBookingWhatsAppUrl(
      SITE_CONFIG.contact.whatsappNumber,
      msg,
    );
    if (waUrl) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputCls =
    "w-full rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/75 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25";

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="border-t border-border-subtle bg-surface-elevated py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="booking-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Form Pemesanan FASTCLEAN
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
            Isi data pemesanan di bawah ini untuk langsung mengirim format
            booking ke WhatsApp admin kami.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-fullName"
                  className="text-sm font-semibold text-ink"
                >
                  Nama <span className="text-brand">*</span>
                </label>
                <input
                  id="booking-fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  placeholder="Nama lengkap Anda"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`${inputCls} ${
                    errors.fullName ? "border-red-600" : "border-border-subtle"
                  }`}
                />
                {errors.fullName && (
                  <p role="alert" className="flex items-center gap-1 text-xs text-red-700">
                    <WarningCircle size={14} weight="fill" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-whatsapp"
                  className="text-sm font-semibold text-ink"
                >
                  No WhatsApp <span className="text-brand">*</span>
                </label>
                <input
                  id="booking-whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={form.whatsapp}
                  onChange={(e) => update("whatsapp", e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  aria-invalid={Boolean(errors.whatsapp)}
                  className={`${inputCls} ${
                    errors.whatsapp ? "border-red-600" : "border-border-subtle"
                  }`}
                />
                {errors.whatsapp && (
                  <p role="alert" className="flex items-center gap-1 text-xs text-red-700">
                    <WarningCircle size={14} weight="fill" aria-hidden="true" />
                    <span>{errors.whatsapp}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="booking-service"
                  className="text-sm font-semibold text-ink"
                >
                  Paket Layanan <span className="text-brand">*</span>
                </label>
                <select
                  id="booking-service"
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                  className={`${inputCls} border-border-subtle`}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} ({s.priceAmount !== null ? `Mulai ${formatRupiah(s.priceAmount)}` : "Sesuai kapasitas"})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="booking-address"
                  className="text-sm font-semibold text-ink"
                >
                  Alamat Lengkap <span className="text-brand">*</span>
                </label>
                <textarea
                  id="booking-address"
                  rows={2}
                  required
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  placeholder="Nama jalan, nomor rumah/kost/unit, kecamatan, Semarang"
                  aria-invalid={Boolean(errors.address)}
                  className={`${inputCls} resize-y ${
                    errors.address ? "border-red-600" : "border-border-subtle"
                  }`}
                />
                {errors.address && (
                  <p role="alert" className="flex items-center gap-1 text-xs text-red-700">
                    <WarningCircle size={14} weight="fill" aria-hidden="true" />
                    <span>{errors.address}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-date"
                  className="text-sm font-semibold text-ink"
                >
                  Tanggal <span className="text-brand">*</span>
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={todayIso || undefined}
                  required
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  className={`${inputCls} ${
                    errors.date ? "border-red-600" : "border-border-subtle"
                  }`}
                />
                {errors.date && (
                  <p role="alert" className="flex items-center gap-1 text-xs text-red-700">
                    <WarningCircle size={14} weight="fill" aria-hidden="true" />
                    <span>{errors.date}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-time"
                  className="text-sm font-semibold text-ink"
                >
                  Jam <span className="text-brand">*</span>
                </label>
                <input
                  id="booking-time"
                  type="time"
                  required
                  value={form.time}
                  onChange={(e) => update("time", e.target.value)}
                  aria-invalid={Boolean(errors.time)}
                  className={`${inputCls} ${
                    errors.time ? "border-red-600" : "border-border-subtle"
                  }`}
                />
                {errors.time && (
                  <p role="alert" className="flex items-center gap-1 text-xs text-red-700">
                    <WarningCircle size={14} weight="fill" aria-hidden="true" />
                    <span>{errors.time}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="booking-maps"
                  className="text-sm font-semibold text-ink"
                >
                  Share Loc Maps{" "}
                  <span className="font-normal text-ink-muted">(Opsional)</span>
                </label>
                <input
                  id="booking-maps"
                  type="url"
                  value={form.mapsUrl}
                  onChange={(e) => update("mapsUrl", e.target.value)}
                  placeholder="https://maps.app.goo.gl/..."
                  className={`${inputCls} border-border-subtle`}
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="booking-notes"
                  className="text-sm font-semibold text-ink"
                >
                  Catatan Tambahan{" "}
                  <span className="font-normal text-ink-muted">(Opsional)</span>
                </label>
                <input
                  id="booking-notes"
                  type="text"
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  placeholder="Contoh: patokan lokasi atau fokus area pembersihan"
                  className={`${inputCls} border-border-subtle`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-6 text-sm font-semibold text-white transition-all hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
              <span>Kirim Booking via WhatsApp</span>
            </button>

            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Pengiriman formulir ini mengajukan permintaan pemesanan. Jadwal
              resmi berlaku setelah dikonfirmasi admin FASTCLEAN.
            </p>
          </form>

          <div className="rounded-2xl border border-border-subtle bg-surface-muted p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-ink">
                Pratinjau Format WhatsApp
              </h3>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand/40"
              >
                <Copy size={14} weight="bold" aria-hidden="true" />
                <span>{copied ? "Tersalin" : "Salin"}</span>
              </button>
            </div>

            <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl border border-border-subtle bg-surface-elevated p-4 font-sans text-xs leading-relaxed text-ink-muted">
              {previewText}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
