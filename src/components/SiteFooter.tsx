import Link from "next/link";
import { Container } from "@/components/Container";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-white dark:border-white/10 dark:bg-black">
      <Container className="py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold tracking-tight text-ink dark:text-foreground">
              Select<span className="text-emerald">Nigeria</span>
            </div>
            <p className="mt-2 max-w-md text-sm text-muted">
              A professional investment promotion experience showcasing Nigeria’s
              priority sectors, policy updates, and investor resources.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              className="rounded-full px-3 py-2 text-ink/80 ring-1 ring-black/10 transition hover:bg-black/[0.03] dark:text-foreground/80 dark:ring-white/10 dark:hover:bg-white/[0.04]"
              href="/sectors"
            >
              Sectors
            </Link>
            <Link
              className="rounded-full px-3 py-2 text-ink/80 ring-1 ring-black/10 transition hover:bg-black/[0.03] dark:text-foreground/80 dark:ring-white/10 dark:hover:bg-white/[0.04]"
              href="/news"
            >
              News
            </Link>
            <Link
              className="rounded-full px-3 py-2 text-ink/80 ring-1 ring-black/10 transition hover:bg-black/[0.03] dark:text-foreground/80 dark:ring-white/10 dark:hover:bg-white/[0.04]"
              href="/toolkit"
            >
              Investor Toolkit
            </Link>
            <Link
              className="rounded-full px-3 py-2 text-ink/80 ring-1 ring-black/10 transition hover:bg-black/[0.03] dark:text-foreground/80 dark:ring-white/10 dark:hover:bg-white/[0.04]"
              href="/contact"
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-black/5 pt-6 text-xs text-muted dark:border-white/10 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Select Nigeria. All rights reserved.</span>
          <span className="text-muted/80">
            Disclaimer: Content is illustrative and for demonstration purposes.
          </span>
        </div>
      </Container>
    </footer>
  );
}

