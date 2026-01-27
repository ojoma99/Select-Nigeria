"use client";

import { TrendingUp, Minus, TrendingDown } from "lucide-react";
import { Card } from "./Card";
import type { MarketSentiment as MarketSentimentType } from "@/lib/types";

interface MarketSentimentProps {
  sentiment: MarketSentimentType;
}

export function MarketSentiment({ sentiment }: MarketSentimentProps) {
  const { positive, neutral, negative, overall } = sentiment;
  const total = positive + neutral + negative;

  const getSentimentConfig = () => {
    switch (overall) {
      case "Positive":
        return {
          icon: TrendingUp,
          color: "text-emerald",
          bgColor: "bg-emerald/10",
          ringColor: "ring-emerald/20",
          label: "Positive",
        };
      case "Negative":
        return {
          icon: TrendingDown,
          color: "text-red-500",
          bgColor: "bg-red-500/10",
          ringColor: "ring-red-500/20",
          label: "Negative",
        };
      default:
        return {
          icon: Minus,
          color: "text-gold",
          bgColor: "bg-gold/15",
          ringColor: "ring-gold/30",
          label: "Neutral",
        };
    }
  };

  const config = getSentimentConfig();
  const Icon = config.icon;

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Market Sentiment
          </div>
          <div className="mt-2 flex items-center gap-3">
            <div
              className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${config.bgColor} ring-1 ${config.ringColor}`}
            >
              <Icon className={`h-6 w-6 ${config.color}`} />
            </div>
            <div>
              <div className={`text-2xl font-semibold ${config.color}`}>
                {config.label}
              </div>
              <div className="text-xs text-muted">
                Based on {total} articles (7 days)
              </div>
            </div>
          </div>
        </div>
      </div>

      {total > 0 && (
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald" />
              <span className="text-ink/80 dark:text-foreground/80">
                Positive
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-20 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                <div
                  className="h-full bg-emerald transition-all"
                  style={{ width: `${(positive / total) * 100}%` }}
                />
              </div>
              <span className="font-semibold text-ink dark:text-foreground">
                {positive}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-gold" />
              <span className="text-ink/80 dark:text-foreground/80">
                Neutral
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-20 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                <div
                  className="h-full bg-gold transition-all"
                  style={{ width: `${(neutral / total) * 100}%` }}
                />
              </div>
              <span className="font-semibold text-ink dark:text-foreground">
                {neutral}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-red-500" />
              <span className="text-ink/80 dark:text-foreground/80">
                Negative
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-20 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                <div
                  className="h-full bg-red-500 transition-all"
                  style={{ width: `${(negative / total) * 100}%` }}
                />
              </div>
              <span className="font-semibold text-ink dark:text-foreground">
                {negative}
              </span>
            </div>
          </div>
        </div>
      )}

      {total === 0 && (
        <div className="mt-6 rounded-xl bg-white/70 p-4 text-center text-sm text-muted ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
          No sentiment data available yet. News aggregation in progress.
        </div>
      )}
    </Card>
  );
}
