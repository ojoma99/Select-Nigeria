import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, RefreshCw } from "lucide-react";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { MarketSentiment } from "@/components/MarketSentiment";
import { AggregateNewsButton } from "@/components/AggregateNewsButton";
import {
  getNewsArticles,
  getMarketSentiment,
  aggregateNews,
  shouldAggregate,
} from "@/lib/news-aggregator";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "News Dashboard",
  description:
    "Automated news aggregation and market sentiment analysis for Nigeria investment.",
};

// ISR: Revalidate every 24 hours (86400 seconds)
export const revalidate = 86400;

export default async function DashboardPage() {
  // Trigger news aggregation only if needed (last aggregation was > 6 hours ago)
  let aggregationStatus = { success: true, count: 0 };
  
  if (shouldAggregate()) {
    try {
      aggregationStatus = await aggregateNews();
    } catch (error) {
      console.error("Background aggregation error:", error);
    }
  }

  // Get current news and sentiment
  const articles = getNewsArticles(20);
  const sentiment = getMarketSentiment();

  return (
    <Container className="py-14">
      <div className="flex items-center justify-between">
        <SectionHeading
          eyebrow="News Dashboard"
          title="Automated News Aggregation"
          description="Real-time news from trusted Nigerian sources, analyzed for investor insights and market sentiment."
        />
        <div className="hidden md:flex md:items-center md:gap-4">
          <div className="flex items-center gap-2 rounded-full bg-emerald/10 px-3 py-1.5 text-xs font-semibold text-emerald ring-1 ring-emerald/20">
            <RefreshCw className="h-3.5 w-3.5" />
            Updates every 24 hours
          </div>
          <AggregateNewsButton />
        </div>
      </div>

      {/* Market Sentiment */}
      <div className="mt-8">
        <MarketSentiment sentiment={sentiment} />
      </div>

      {/* Latest Articles */}
      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight text-ink dark:text-foreground">
            Latest News Articles
          </h2>
          <Link
            href="/news"
            className="text-sm font-semibold text-emerald hover:text-emerald/80"
          >
            View all <ArrowRight className="ml-1 inline h-4 w-4" />
          </Link>
        </div>

        {articles.length > 0 ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={article.source_url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card className="h-full p-6 transition hover:ring-emerald/25">
                  {article.image_url && (
                    <div className="relative mb-4 aspect-video overflow-hidden rounded-xl">
                      <img
                        src={article.image_url}
                        alt={article.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-white/70 px-2.5 py-1 text-ink/80 ring-1 ring-black/5 dark:bg-white/[0.03] dark:text-foreground/80 dark:ring-white/10">
                          {article.source}
                        </span>
                        <span className="text-muted">
                          {formatDate(article.published_at)}
                        </span>
                        {article.sentiment && (
                          <span
                            className={`rounded-full px-2.5 py-1 font-semibold ${
                              article.sentiment === "Positive"
                                ? "bg-emerald/10 text-emerald ring-1 ring-emerald/20"
                                : article.sentiment === "Negative"
                                ? "bg-red-500/10 text-red-500 ring-1 ring-red-500/20"
                                : "bg-gold/15 text-gold ring-1 ring-gold/30"
                            }`}
                          >
                            {article.sentiment}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-base font-semibold leading-snug text-ink dark:text-foreground">
                        {article.title}
                      </h3>

                      {article.description && (
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                          {article.description}
                        </p>
                      )}

                      {article.investor_insight && (
                        <div className="mt-4 rounded-xl bg-emerald/5 p-3 ring-1 ring-emerald/10">
                          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald">
                            Investor Insight
                          </div>
                          <p className="mt-1.5 text-sm leading-6 text-ink/90 dark:text-foreground/90">
                            {article.investor_insight}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="mt-6 p-12 text-center">
            <div className="text-sm text-muted">
              No articles available yet. News aggregation is in progress.
            </div>
            {aggregationStatus.count > 0 && (
              <div className="mt-2 text-xs text-muted">
                Last aggregation: {aggregationStatus.count} articles processed
              </div>
            )}
          </Card>
        )}
      </div>

      {/* Aggregation Status */}
      {aggregationStatus.count > 0 && (
        <div className="mt-8 rounded-xl bg-emerald/10 p-4 text-center text-sm text-ink ring-1 ring-emerald/20 dark:text-foreground">
          <div className="font-semibold">
            ✓ Successfully aggregated {aggregationStatus.count} articles
          </div>
          <div className="mt-1 text-xs text-muted">
            Next automatic update in 24 hours
          </div>
        </div>
      )}

      {/* Manual Trigger (Mobile) */}
      <div className="mt-6 md:hidden">
        <AggregateNewsButton />
      </div>
    </Container>
  );
}
