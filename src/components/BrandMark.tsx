interface BrandMarkProps {
  className?: string;
  compact?: boolean;
}

export function BrandMark({ className = '', compact = false }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="26"
        height="30"
        viewBox="0 0 26 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 text-[#141413]"
      >
        {/* Minimalist architectural Rawaq arch + inner gallery frame */}
        <path
          d="M2 28V12.5C2 6.70101 6.70101 2 12.5 2H13.5C19.299 2 24 6.70101 24 12.5V28H2Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M6.5 28V13C6.5 9.41015 9.41015 6.5 13 6.5C16.5899 6.5 19.5 9.41015 19.5 13V28"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <line x1="13" y1="6.5" x2="13" y2="28" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      </svg>
      {!compact && (
        <span className="font-sans text-[17px] font-semibold tracking-[0.22em] text-[#141413] uppercase whitespace-nowrap">
          RAWAQ
        </span>
      )}
    </span>
  );
}
