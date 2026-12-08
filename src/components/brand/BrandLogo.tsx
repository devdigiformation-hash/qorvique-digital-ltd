import Link from "next/link";

interface BrandLogoProps {
  variant?: "header" | "inverse";
  compact?: boolean;
  className?: string;
}

/**
 * Refined typographic QORVIQUE DIGITAL LTD identity mark with minimal geometric Q emblem.
 */
export function BrandLogo({ variant = "header", compact = false, className = "" }: BrandLogoProps) {
  const isInverse = variant === "inverse";

  return (
    <Link
      href="/"
      aria-label="QORVIQUE DIGITAL LTD — Home"
      className={`inline-flex items-center gap-2.5 shrink-0 no-underline group ${className}`}
    >
      <span
        aria-hidden="true"
        className="relative grid place-items-center w-9 h-9 rounded-[10px] shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
        style={{
          background: isInverse
            ? "linear-gradient(145deg, #123058 0%, #071931 100%)"
            : "linear-gradient(145deg, var(--navy) 0%, var(--navy-deep) 100%)",
          border: isInverse ? "1px solid rgba(255, 255, 255, 0.18)" : "1px solid rgba(11, 37, 69, 0.18)",
          boxShadow: "0 4px 12px rgba(7, 25, 49, 0.22)",
        }}
      >
        <svg viewBox="0 0 36 36" width="24" height="24" fill="none" aria-hidden="true">
          <circle cx="17.5" cy="17" r="9.5" stroke="#FFFFFF" strokeWidth="2.8" />
          <path
            d="M21 20.5L27.5 27"
            stroke="#FF8A00"
            strokeWidth="3.1"
            strokeLinecap="round"
          />
          <circle cx="24" cy="11.5" r="2" fill="#FF8A00" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className="font-extrabold tracking-[-0.03em] text-[1.16rem] sm:text-[1.24rem]"
          style={{
            fontFamily: "var(--font-jakarta), system-ui, sans-serif",
            color: isInverse ? "#FFFFFF" : "var(--ink)",
          }}
        >
          QORVI<span style={{ color: isInverse ? "#FFA333" : "var(--orange)" }}>Q</span>UE
        </span>
        {!compact && (
          <span
            className="text-[0.61rem] font-bold tracking-[0.21em] uppercase mt-[3px]"
            style={{
              color: isInverse ? "#C4D4E8" : "var(--muted)",
            }}
          >
            DIGITAL LTD
          </span>
        )}
      </span>
    </Link>
  );
}
