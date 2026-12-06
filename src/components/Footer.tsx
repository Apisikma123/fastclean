import {
  InstagramLogo,
  MapPin,
  ShareNetwork,
  TiktokLogo,
  FacebookLogo,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { SITE_CONFIG, type SocialLink } from "@/data/site";
import { buildDirectChatUrl } from "@/lib/whatsapp";
import { BrandMark } from "./BrandMark";

function SocialIcon({ platform }: { platform: SocialLink["platform"] }) {
  switch (platform) {
    case "Instagram":
      return <InstagramLogo size={18} weight="duotone" aria-hidden="true" />;
    case "TikTok":
      return <TiktokLogo size={18} weight="duotone" aria-hidden="true" />;
    case "Facebook":
      return <FacebookLogo size={18} weight="duotone" aria-hidden="true" />;
    default:
      return <ShareNetwork size={18} weight="duotone" aria-hidden="true" />;
  }
}

export function Footer() {
  const directChatUrl = buildDirectChatUrl(SITE_CONFIG.contact.whatsappNumber);

  return (
    <footer
      id="kontak"
      className="mt-auto border-t border-border-subtle bg-surface-muted/80"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#beranda" aria-label="FASTCLEAN Beranda">
              <BrandMark />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink">
              <MapPin
                size={18}
                weight="duotone"
                className="shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>Area layanan: {SITE_CONFIG.contact.areaLabel}</span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-bold text-ink">Hubungi Langsung</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Konsultasi kebutuhan dan penjadwalan cleaning service langsung
              bersama admin kami.
            </p>
            <div className="mt-4">
              {directChatUrl ? (
                <a
                  href={directChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover active:scale-[0.98]"
                >
                  <WhatsappLogo size={19} weight="fill" aria-hidden="true" />
                  <span>Chat WhatsApp ({SITE_CONFIG.contact.whatsappDisplay})</span>
                </a>
              ) : (
                <div className="inline-flex items-center gap-2.5 rounded-xl border border-dashed border-border-subtle bg-surface-elevated px-4 py-3 text-xs font-medium text-ink-muted">
                  <WhatsappLogo
                    size={18}
                    weight="duotone"
                    className="shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>Menunggu nomor WhatsApp resmi</span>
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-ink">Media Sosial</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
              {SITE_CONFIG.contact.socials.map((social) => (
                <li key={social.platform}>
                  {social.url ? (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 font-medium text-ink transition-colors hover:text-brand"
                    >
                      <span className="text-brand">
                        <SocialIcon platform={social.platform} />
                      </span>
                      <span>{social.handle}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2.5">
                      <span className="text-brand">
                        <SocialIcon platform={social.platform} />
                      </span>
                      <span>
                        {social.platform}{" "}
                        <span className="text-xs opacity-80">(Segera)</span>
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>&copy; {SITE_CONFIG.brandName}. Seluruh hak cipta dilindungi.</p>
          <p>
            Website oleh{" "}
            <a
              href="https://web-by-aga.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink transition-colors hover:text-brand"
            >
              Aga
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
