"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { Container } from "./Container";

const navLinks = [
  { href: "/sectors", label: "Opportunities" },
  { href: "/news", label: "News" },
  { href: "/map", label: "Investment Map" },
  { href: "/roadmap", label: "Sector Guides" },
  { href: "/about", label: "About" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-white/10 backdrop-blur-xl supports-[backdrop-filter]:bg-white/5">
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Select Nigeria Wordmark */}
          <Link 
            href="/" 
            className="group inline-flex items-center gap-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20 transition group-hover:bg-emerald/15">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-ink dark:text-foreground">
              Select<span className="text-emerald">Nigeria</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname?.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/20 text-ink dark:text-foreground"
                      : "text-ink/80 hover:bg-white/10 hover:text-ink dark:text-foreground/80 dark:hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop Get Started Button */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-gold hover:shadow-lg hover:shadow-gold/20"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full p-2 text-ink/80 transition hover:bg-white/10 md:hidden dark:text-foreground/80"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-white/10 backdrop-blur-xl md:hidden">
          <Container className="py-4">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href || pathname?.startsWith(`${link.href}/`);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-white/20 text-ink dark:text-foreground"
                        : "text-ink/80 hover:bg-white/10 hover:text-ink dark:text-foreground/80 dark:hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-emerald px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-gold"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Container>
        </div>
      )}
    </nav>
  );
}
