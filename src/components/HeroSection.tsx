import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function HeroSection() {
  const { hero } = SITE_CONFIG;

  return (
    <section
      id="beranda"
      className="relative overflow-hidden pt-10 pb-14 md:pt-14 md:pb-20 lg:flex lg:min-h-[calc(100dvh-72px)] lg:items-center lg:py-12"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-6 animate-hero-enter">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            {hero.eyebrow}
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <WhatsAppButton
              label={hero.primaryCta}
              className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-6 text-sm font-semibold text-white transition-all hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />

            <a
              href="#layanan"
              className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-xl border border-border-subtle bg-surface-elevated px-6 text-sm font-semibold text-ink transition-all hover:border-brand/50 hover:bg-surface-muted active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 animate-hero-enter">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted shadow-[0_18px_40px_-24px_rgba(15,36,56,0.22)]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
