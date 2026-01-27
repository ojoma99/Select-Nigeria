import newsJson from "@/data/news.json";
import opportunitiesJson from "@/data/opportunities.json";
import type { NewsItem, Opportunity } from "@/lib/types";

export function getNews(): NewsItem[] {
  const items = newsJson as NewsItem[];
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return getNews().find((n) => n.slug === slug);
}

export function getOpportunities(): Opportunity[] {
  const items = opportunitiesJson as Opportunity[];
  return [...items].sort((a, b) => a.sector.localeCompare(b.sector));
}

export function getOpportunitiesBySector(sector: Opportunity["sector"]) {
  return getOpportunities().filter((o) => o.sector === sector);
}

