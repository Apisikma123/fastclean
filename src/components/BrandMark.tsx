interface BrandMarkProps {
  compact?: boolean;
}

/**
 * Logo resmi FASTCLEAN (Precision Sweep F mark + wordmark).
 * Sumber vektor standalone tersedia di /public/brand/.
 */
export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        width={36}
        height={36}
        fill="none"
        aria-hidden="true"
        className="h-9 w-9 shrink-0"
      >
        <path
          d="M9 40V18C9 12.4772 13.4772 8 19 8H39L35.4 15.5H19C17.3431 15.5 16 16.8431 16 18.5V40H9Z"
          fill="#0F2438"
        />
        <path d="M19.5 22.5H35L31.4 29.5H19.5V22.5Z" fill="#0F766E" />
        <path
          d="M25.5 34.5C25.5 32.567 27.067 31 29 31H37.5C37.5 35.9706 33.4706 40 28.5 40H25.5V34.5Z"
          fill="#14B8A6"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[18px] font-extrabold tracking-[-0.03em] text-ink">
          FAST<span className="text-brand">CLEAN</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Cleaning Service
          </span>
        )}
      </span>
    </span>
  );
}
