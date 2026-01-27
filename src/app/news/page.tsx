import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, TrendingUp, FileText, BarChart3 } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { getNews, getOpportunities } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "News Portal",
  description:
    "Clean, blog-style coverage of policy changes, FDI signals, and sector updates relevant to investors.",
};

export default function NewsPage() {
  const news = getNews();
  const featured = news[0];
  const rest = news.slice(1);
  const opportunities = getOpportunities();

  const policyUpdates = news
    .filter((n) => n.category === "Policy" || n.category === "Incentives")
    .slice(0, 4);

  const topTags = opportunities
    .flatMap((o) => o.tags)
    .reduce<Record<string, number>>((acc, t) => {
      acc[t] = (acc[t] ?? 0) + 1;
      return acc;
    }, {});
  const marketTrends = Object.entries(topTags)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([tag]) => tag);

  return (
    <Container className="py-14">
      <SectionHeading
        eyebrow="News portal"
        title="Policy updates, FDI signals, and sector briefs"
        description="A minimalist newsroom designed for fast scanning—dates, categories, and investor relevance at a glance."
        right={
          <ButtonLink href="/contact" variant="primary">
            Contact an Advisor <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        }
      />

      {featured ? (
        <div className="mt-10">
          <Card className="p-7">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-emerald/10 px-3 py-1 font-semibold text-emerald ring-1 ring-emerald/20">
                    Featured
                  </span>
                  <span className="rounded-full bg-white/70 px-3 py-1 text-ink/80 ring-1 ring-black/5 dark:bg-white/[0.03] dark:text-foreground/80 dark:ring-white/10">
                    {featured.category}
                  </span>
                  <span className="text-muted">{formatDate(featured.date)}</span>
                </div>
                <h2 className="mt-4 text-pretty text-2xl font-semibold tracking-tight text-ink dark:text-foreground">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {featured.excerpt}
                </p>
              </div>
              <div className="shrink-0">
                <ButtonLink href={`/news/${featured.slug}`} variant="ghost">
                  Read article <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </Card>
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="grid gap-4">
            {rest.map((n) => (
              <Link key={n.slug} href={`/news/${n.slug}`} className="block">
                <Card className="p-6 transition hover:ring-emerald/25">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-white/70 px-3 py-1 text-ink/80 ring-1 ring-black/5 dark:bg-white/[0.03] dark:text-foreground/80 dark:ring-white/10">
                          {n.category}
                        </span>
                        <span className="text-muted">{formatDate(n.date)}</span>
                      </div>
                      <div className="mt-3 text-base font-semibold text-ink dark:text-foreground">
                        {n.title}
                      </div>
                      <p className="mt-2 text-sm leading-7 text-muted">
                        {n.excerpt}
                      </p>
                    </div>
                    <span className="mt-1 text-emerald">→</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-4 grid gap-6">
            {/* Market Trends Section */}
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 ring-1 ring-emerald/20">
                  <TrendingUp className="h-5 w-5 text-emerald" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-ink dark:text-foreground">
                    Market Trends
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">
                    Current opportunity signals
                  </p>
                </div>
              </div>
              
              <p className="mt-4 text-sm leading-7 text-muted">
                Signals from current opportunity pipelines—useful for quick sector
                orientation and investment tracking.
              </p>

              <div className="mt-5 rounded-xl bg-white/70 p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  <BarChart3 className="h-3.5 w-3.5" />
                  Trending Topics
                </div>
                <div className="flex flex-wrap gap-2">
                  {marketTrends.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-emerald/5 px-3 py-1.5 text-xs font-medium text-ink ring-1 ring-emerald/10 transition hover:bg-emerald/10 hover:ring-emerald/20 dark:text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <ButtonLink href="/sectors" variant="ghost" className="w-full">
                  Explore sectors <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </Card>

            {/* Policy Updates Section */}
            <Card className="p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 ring-1 ring-gold/30">
                    <FileText className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-ink dark:text-foreground">
                      Policy Updates
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">
                      Regulatory & incentives
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald/10 px-3 py-1 text-xs font-semibold text-emerald ring-1 ring-emerald/20">
                  Focus
                </span>
              </div>
              
              <p className="mt-4 text-sm leading-7 text-muted">
                Quick access to policy and incentives notes most relevant to FDI
                structuring and compliance planning.
              </p>

              <div className="mt-5 grid gap-3">
                {policyUpdates.length > 0 ? (
                  policyUpdates.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/news/${p.slug}`}
                      className="group rounded-xl bg-white/70 p-4 ring-1 ring-black/5 transition hover:bg-white/90 hover:ring-emerald/25 dark:bg-white/[0.03] dark:ring-white/10 dark:hover:bg-white/[0.05]"
                    >
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="rounded-full bg-gold/15 px-2.5 py-1 font-semibold text-ink ring-1 ring-gold/30 dark:text-foreground">
                          {p.category}
                        </span>
                        <span className="text-muted">{formatDate(p.date)}</span>
                      </div>
                      <div className="mt-2.5 text-sm font-semibold leading-snug text-ink dark:text-foreground">
                        {p.title}
                      </div>
                      <div className="mt-2 text-xs leading-6 text-muted line-clamp-2">
                        {p.excerpt}
                      </div>
                      <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-emerald opacity-0 transition group-hover:opacity-100">
                        Read more <ArrowRight className="h-3 w-3" />
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="rounded-xl bg-white/70 p-4 text-center text-sm text-muted ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
                    No policy updates available
                  </div>
                )}
              </div>

              <div className="mt-6 grid gap-3 border-t border-black/5 pt-5 dark:border-white/10">
                <ButtonLink href="/toolkit" variant="ghost" className="w-full">
                  Investor Toolkit <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/contact" variant="primary" className="w-full">
                  Contact an Advisor <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </Card>
          </div>
        </aside>
      </div>
    </Container>
  );
}

