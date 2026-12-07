"use client";

import { WhatsappLogo } from "@phosphor-icons/react";

interface ServiceBookButtonProps {
  serviceName: string;
}

export function ServiceBookButton({ serviceName }: ServiceBookButtonProps) {
  const handleClick = () => {
    window.dispatchEvent(
      new CustomEvent("fastclean:select-service", { detail: serviceName }),
    );
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
      <span>Booking Sekarang</span>
    </button>
  );
}
