"use server";

import { aggregateNews, getNewsArticles, getMarketSentiment } from "@/lib/news-aggregator";
import { revalidatePath } from "next/cache";

export async function triggerNewsAggregation() {
  try {
    const result = await aggregateNews();
    
    // Revalidate the dashboard page
    revalidatePath("/dashboard");
    revalidatePath("/news");
    
    return {
      success: result.success,
      count: result.count,
      error: result.error,
    };
  } catch (error) {
    return {
      success: false,
      count: 0,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function getLatestNews(limit: number = 20) {
  return getNewsArticles(limit);
}

export async function getSentimentData() {
  return getMarketSentiment();
}
