import {
  ChatCircleDots,
  MagnifyingGlass,
  MapPin,
  Sparkle,
  Wind,
} from "@phosphor-icons/react/dist/ssr";
import { ADVANTAGES, SITE_CONFIG, type AdvantageItem } from "@/data/site";
import { Reveal } from "./Reveal";

function AdvantageIcon({ id }: { id: AdvantageItem["id"] }) {
  switch (id) {
    case "responsif":
      return <ChatCircleDots size={22} weight="duotone" aria-hidden="true" />;
    case "detail":
      return <MagnifyingGlass size={22} weight="duotone" aria-hidden="true" />;
    case "bersih":
      return <Sparkle size={22} weight="duotone" aria-hidden="true" />;
    case "wangi":
      return <Wind size={22} weight="duotone" aria-hidden="true" />;
  }
}

export function AboutSection() {
  const { about } = SITE_CONFIG;

  return (
    <section
      id="tentang"
      aria-labelledby="tentang-heading"
      className="border-y border-border-subtle bg-surface-elevated py-14 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="tentang-heading"
                className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                {about.headline}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                {about.description}
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-semibold text-ink">
              <MapPin
                size={18}
                weight="duotone"
                className="shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>{SITE_CONFIG.serviceArea}</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border-subtle pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border-subtle">
          {ADVANTAGES.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.04}
              className={idx === 0 ? "lg:pr-8" : "lg:px-8"}
            >
              <div className="flex flex-col items-start">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <AdvantageIcon id={item.id} />
                </span>
                <h3 className="mt-3.5 text-base font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
