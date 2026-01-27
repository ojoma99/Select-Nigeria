"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/Button";

const nav = [
  { href: "/", label: "Home" },
  { href: "/sectors", label: "Investment Sectors" },
  { href: "/news", label: "News" },
  { href: "/map", label: "Investment Map" },
  { href: "/roadmap", label: "Investor Roadmap" },
  { href: "/toolkit", label: "Investor Toolkit" },
] as const;

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  const active = useMemo(() => {
    if (!pathname) return "/";
    return pathname;
  }, [pathname]);

  return (
    <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-6">
      {nav.map((item) => {
        const isActive =
          item.href === "/"
            ? active === "/"
            : active === item.href || active.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={[
              "rounded-full px-3 py-2 text-sm font-medium transition",
              "hover:bg-black/[0.03] dark:hover:bg-white/[0.04]",
              isActive
                ? "text-emerald"
                : "text-ink/80 dark:text-foreground/80",
            ].join(" ")}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-surface-2 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:ring-2 focus:ring-emerald/30"
      >
        Skip to content
      </a>

      <div className="border-b border-black/5 bg-surface/70 backdrop-blur-xl dark:border-white/10">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/" className="group inline-flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-ink dark:text-foreground">
              Select<span className="text-emerald">Nigeria</span>
            </span>
          </Link>

          <nav className="hidden md:block">
            <NavLinks />
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <ButtonLink href="/contact" variant="primary" ariaLabel="Contact an advisor">
              Contact an Advisor <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full p-2 text-ink/80 ring-1 ring-black/10 transition hover:bg-black/[0.03] active:bg-black/[0.05] md:hidden dark:text-foreground/80 dark:ring-white/10 dark:hover:bg-white/[0.04] dark:active:bg-white/[0.06]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </Container>
      </div>

      {open ? (
        <div className="border-b border-black/5 bg-surface-2/90 backdrop-blur-xl md:hidden dark:border-white/10">
          <Container className="py-3">
            <NavLinks onNavigate={() => setOpen(false)} />
            <div className="mt-3">
              <ButtonLink
                href="/contact"
                variant="primary"
                className="w-full"
                ariaLabel="Contact an advisor"
              >
                Contact an Advisor <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

