import Image from "next/image";
import { Check, Clock, Users } from "@phosphor-icons/react/dist/ssr";
import { SERVICES, formatRupiah } from "@/data/services";
import { WhatsAppButton } from "./WhatsAppButton";

export function ServicesSection() {
  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="layanan-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Paket Harga Layanan FASTCLEAN
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Pilihan layanan cleaning service di Semarang dan sekitarnya dengan
            estimasi durasi dan tenaga kerja yang jelas.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated transition-all duration-200 hover:border-brand/40 hover:shadow-[0_14px_32px_-20px_rgba(15,36,56,0.2)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover transition-transform duration-300 group-hover:scale-[1.03] ${service.imageClassName ?? "object-center"}`}
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-bold tracking-tight text-ink">
                    {service.name}
                  </h3>
                  <div className="shrink-0 text-right">
                    {service.priceAmount !== null && service.priceUnit && (
                      <p className="text-[11px] font-semibold text-ink-muted">
                        {service.priceUnit}
                      </p>
                    )}
                    <p className="text-lg font-extrabold tracking-tight text-brand">
                      {formatRupiah(service.priceAmount)}
                    </p>
                  </div>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {service.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} weight="bold" className="text-brand" aria-hidden="true" />
                    <span>Durasi: {service.duration}</span>
                  </span>
                  {service.cleaners && (
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={14} weight="bold" className="text-brand" aria-hidden="true" />
                      <span>{service.cleaners}</span>
                    </span>
                  )}
                </div>

                {service.includedTasks.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-border-subtle pt-4">
                    {service.includedTasks.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-2 text-[13px] leading-snug text-ink-muted"
                      >
                        <Check
                          size={15}
                          weight="bold"
                          className="mt-0.5 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-5">
                  <div className="border-t border-border-subtle pt-4">
                    <WhatsAppButton
                      serviceName={service.name}
                      label="Booking Sekarang"
                      className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
