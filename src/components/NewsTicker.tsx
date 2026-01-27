import Link from "next/link";
import { Newspaper } from "lucide-react";
import { getNews } from "@/lib/data";
import { formatDate } from "@/lib/format";

export function NewsTicker() {
  const news = getNews().slice(0, 6);
  const items = [...news, ...news];

  return (
    <div className="overflow-hidden rounded-[var(--radius-xl)] bg-surface-2/70 ring-1 ring-black/5 backdrop-blur dark:ring-white/10">
      <div className="flex items-center gap-3 border-b border-black/5 px-4 py-3 dark:border-white/10">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald">
          <Newspaper className="h-4 w-4" />
          Latest News
        </div>
        <div className="ml-auto text-xs text-muted">
          Updated regularly • Policy & FDI signals
        </div>
      </div>

      <div className="relative">
        <div
          className={[
            "flex w-max gap-3 px-4 py-4",
            "animate-[ticker-marquee_28s_linear_infinite]",
            "hover:[animation-play-state:paused]",
          ].join(" ")}
          aria-label="Latest news ticker"
        >
          {items.map((n, idx) => (
            <Link
              key={`${n.slug}-${idx}`}
              href={`/news/${n.slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm text-ink ring-1 ring-black/5 transition hover:bg-white dark:bg-white/[0.03] dark:text-foreground dark:ring-white/10 dark:hover:bg-white/[0.05]"
            >
              <span className="text-xs font-semibold text-gold">
                {formatDate(n.date)}
              </span>
              <span className="h-4 w-px bg-black/10 dark:bg-white/10" />
              <span className="max-w-[38ch] truncate">{n.title}</span>
              <span className="ml-1 rounded-full bg-emerald/10 px-2 py-0.5 text-[11px] font-semibold text-emerald ring-1 ring-emerald/20">
                {n.category}
              </span>
              <span className="sr-only">Read</span>
              <span className="opacity-0 transition group-hover:opacity-100">
                →
              </span>
            </Link>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
      </div>
    </div>
  );
}

