export type NewsItem = {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  category: "Macro" | "Policy" | "Incentives" | "FDI" | "Sector" | "Talent";
  excerpt: string;
  content: string; // paragraphs separated by blank lines
};

export type Opportunity = {
  id: string;
  sector: "Agriculture" | "Tech" | "Energy" | "Infrastructure";
  title: string;
  location: string;
  ticketUSD: string;
  timeline: string;
  summary: string;
  tags: string[];
};

// News Aggregator Types
export type NewsArticle = {
  id?: number;
  title: string;
  slug: string;
  source: string;
  source_url?: string;
  published_at: string;
  description?: string;
  content?: string;
  investor_insight?: string;
  sentiment?: "Positive" | "Neutral" | "Negative";
  category?: string;
  image_url?: string;
  created_at?: string;
  updated_at?: string;
};

export type MarketSentiment = {
  positive: number;
  neutral: number;
  negative: number;
  overall: "Positive" | "Neutral" | "Negative";
};