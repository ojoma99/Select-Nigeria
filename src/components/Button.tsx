import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<Variant, string> = {
  primary:
    "bg-emerald text-white shadow-sm hover:bg-emerald/90 active:bg-emerald/85",
  secondary:
    "bg-gold/15 text-ink ring-1 ring-gold/35 hover:bg-gold/20 active:bg-gold/25",
  ghost:
    "text-ink ring-1 ring-black/10 hover:bg-black/[0.03] active:bg-black/[0.05] dark:ring-white/10 dark:hover:bg-white/[0.04] dark:active:bg-white/[0.06] dark:text-foreground",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

