"use client";

import { useState } from "react";
import { List, WhatsappLogo, X } from "@phosphor-icons/react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { buildDirectChatUrl } from "@/lib/whatsapp";
import { BrandMark } from "./BrandMark";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const waUrl = buildDirectChatUrl(SITE_CONFIG.contact.whatsappNumber);

  const ctaProps = waUrl
    ? { href: waUrl, target: "_blank", rel: "noopener noreferrer" }
    : { href: "#kontak" };

  return (
    <header className="sticky top-0 z-40 h-16 md:h-[72px] w-full border-b border-border-subtle bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#beranda"
          aria-label={`${SITE_CONFIG.brandName} - Kembali ke beranda`}
          className="shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <BrandMark />
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-md text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <a
            {...ctaProps}
            className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-5 text-sm font-semibold text-white transition-all hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
            <span>{SITE_CONFIG.hero.primaryCta}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-ink"
        >
          {mobileOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-b border-border-subtle bg-surface-elevated px-4 pb-5 pt-3 shadow-lg"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-ink transition-colors hover:bg-surface-muted"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            {...ctaProps}
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
            <span>{SITE_CONFIG.hero.primaryCta}</span>
          </a>
        </div>
      )}
    </header>
  );
}
