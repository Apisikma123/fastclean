import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { SITE_CONFIG } from "@/data/site";
import { buildDirectChatUrl } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  serviceName?: string;
  label?: string;
  className?: string;
  showIcon?: boolean;
}

/**
 * Tombol chat langsung ke WhatsApp admin Fastclean.
 * Mengarah ke wa.me jika NEXT_PUBLIC_WHATSAPP_NUMBER sudah diisi,
 * atau ke #kontak bila nomor resmi masih menunggu konfigurasi.
 */
export function WhatsAppButton({
  serviceName,
  label = "Chat WhatsApp",
  className = "",
  showIcon = true,
}: WhatsAppButtonProps) {
  const url = buildDirectChatUrl(
    SITE_CONFIG.contact.whatsappNumber,
    serviceName,
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {showIcon && <WhatsappLogo size={18} weight="fill" aria-hidden="true" />}
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href="#kontak"
      title="Nomor WhatsApp resmi Fastclean belum dikonfigurasi"
      className={className}
    >
      {showIcon && <WhatsappLogo size={18} weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </a>
  );
}
