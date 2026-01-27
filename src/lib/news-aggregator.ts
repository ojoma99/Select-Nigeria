import { getDb } from "./db";
import type { NewsArticle } from "./types";

// Trusted Nigerian sources for credibility
const TRUSTED_SOURCES = [
  "sec.gov.ng",
  "cbn.gov.ng",
  "punchng.com",
  "businessday.ng",
  "vanguardngr.com",
  "thisdaylive.com",
  "guardian.ng",
  "premiumtimesng.com",
  "nairametrics.com",
  "thecable.ng",
  "nigerianstockexchange.com",
];

// NewsAPI.org integration
export async function fetchNewsFromAPI(): Promise<NewsArticle[]> {
  const apiKey = process.env.NEWSAPI_KEY;
  
  if (!apiKey) {
    throw new Error("NEWSAPI_KEY environment variable is not set");
  }

  try {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=Nigeria Investment&language=en&sortBy=publishedAt&pageSize=50&apiKey=${apiKey}`,
      { next: { revalidate: 3600 } } // Cache for 1 hour
    );

    if (!response.ok) {
      throw new Error(`NewsAPI error: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (data.status !== "ok") {
      throw new Error(`NewsAPI error: ${data.message || "Unknown error"}`);
    }

    const articles: NewsArticle[] = data.articles
      .filter((article: any) => {
        // Filter for trusted sources or general reputable sources
        const sourceDomain = article.url
          ? new URL(article.url).hostname.toLowerCase()
          : "";
        
        return (
          TRUSTED_SOURCES.some((trusted) =>
            sourceDomain.includes(trusted)
          ) ||
          // Also allow major international financial news sources
          sourceDomain.includes("reuters.com") ||
          sourceDomain.includes("bloomberg.com") ||
          sourceDomain.includes("ft.com") ||
          sourceDomain.includes("wsj.com")
        );
      })
      .map((article: any) => {
        const slug = generateSlug(article.title);
        return {
          title: article.title || "",
          slug,
          source: article.source?.name || "Unknown",
          source_url: article.url || "",
          published_at: article.publishedAt || new Date().toISOString(),
          description: article.description || "",
          content: article.content || "",
          image_url: article.urlToImage || "",
        };
      });

    return articles;
  } catch (error) {
    console.error("Error fetching news from NewsAPI:", error);
    throw error;
  }
}

// Generate AI-powered Investor Insight
export async function generateInvestorInsight(
  title: string,
  description: string,
  content?: string
): Promise<string> {
  const openaiApiKey = process.env.OPENAI_API_KEY;

  if (!openaiApiKey) {
    // Fallback to a simple summary if no API key
    return `This news about ${title.substring(0, 50)}... may impact investment decisions in Nigeria's key sectors.`;
  }

  try {
    const { default: OpenAI } = await import("openai");
    const openai = new OpenAI({ apiKey: openaiApiKey });

    const prompt = `As an investment analyst, provide a single sentence "Investor Insight" explaining why this news matters for investors considering Nigeria:

Title: ${title}
Description: ${description || ""}
${content ? `Content: ${content.substring(0, 500)}...` : ""}

Provide only one concise sentence focusing on investment implications, opportunities, or risks.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert investment analyst specializing in Nigerian markets. Provide concise, actionable insights.",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 100,
      temperature: 0.7,
    });

    return (
      completion.choices[0]?.message?.content?.trim() ||
      "This news may impact investment opportunities in Nigeria."
    );
  } catch (error) {
    console.error("Error generating investor insight:", error);
    return `This news about ${title.substring(0, 50)}... may impact investment decisions in Nigeria's key sectors.`;
  }
}

// Analyze sentiment (Positive, Neutral, Negative)
export async function analyzeSentiment(
  title: string,
  description: string,
  investorInsight: string
): Promise<"Positive" | "Neutral" | "Negative"> {
  const openaiApiKey = process.env.OPENAI_API_KEY;

  if (!openaiApiKey) {
    // Simple keyword-based fallback
    const text = `${title} ${description} ${investorInsight}`.toLowerCase();
    const positiveWords = [
      "growth",
      "increase",
      "opportunity",
      "investment",
      "expansion",
      "positive",
      "strong",
      "boost",
      "surge",
      "gain",
    ];
    const negativeWords = [
      "decline",
      "decrease",
      "risk",
      "crisis",
      "negative",
      "fall",
      "drop",
      "loss",
      "concern",
      "warning",
    ];

    const positiveCount = positiveWords.filter((word) =>
      text.includes(word)
    ).length;
    const negativeCount = negativeWords.filter((word) =>
      text.includes(word)
    ).length;

    if (positiveCount > negativeCount) return "Positive";
    if (negativeCount > positiveCount) return "Negative";
    return "Neutral";
  }

  try {
    const { default: OpenAI } = await import("openai");
    const openai = new OpenAI({ apiKey: openaiApiKey });

    const prompt = `Analyze the sentiment of this investment news and return ONLY one word: "Positive", "Neutral", or "Negative".

Title: ${title}
Description: ${description || ""}
Investor Insight: ${investorInsight}

Consider the overall tone and investment implications.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a sentiment analysis tool. Return only one word: Positive, Neutral, or Negative.",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 10,
      temperature: 0.3,
    });

    const sentiment = completion.choices[0]?.message?.content
      ?.trim()
      .toLowerCase();

    if (sentiment?.includes("positive")) return "Positive";
    if (sentiment?.includes("negative")) return "Negative";
    return "Neutral";
  } catch (error) {
    console.error("Error analyzing sentiment:", error);
    return "Neutral";
  }
}

// Save articles to database
export async function saveNewsArticles(articles: NewsArticle[]): Promise<void> {
  if (!db) {
    // Database not available (e.g., in Vercel serverless)
    console.warn("Database not available, skipping save");
    return;
  }

  try {
    const insert = db.prepare(`
      INSERT OR REPLACE INTO news_articles (
        title, slug, source, source_url, published_at, description, 
        content, investor_insight, sentiment, category, image_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertMany = db.transaction((articles: NewsArticle[]) => {
      for (const article of articles) {
        insert.run(
          article.title,
          article.slug,
          article.source,
          article.source_url || null,
          article.published_at,
          article.description || null,
          article.content || null,
          article.investor_insight || null,
          article.sentiment || null,
          article.category || null,
          article.image_url || null
        );
      }
    });

    insertMany(articles);
  } catch (error) {
    console.error("Error saving articles to database:", error);
  }
}

// Main aggregation function
export async function aggregateNews(): Promise<{
  success: boolean;
  count: number;
  error?: string;
}> {
  try {
    // Fetch news from NewsAPI
    const articles = await fetchNewsFromAPI();

    // Process each article with AI
    const processedArticles = await Promise.all(
      articles.map(async (article) => {
        const investorInsight = await generateInvestorInsight(
          article.title,
          article.description || "",
          article.content
        );

        const sentiment = await analyzeSentiment(
          article.title,
          article.description || "",
          investorInsight
        );

        return {
          ...article,
          investor_insight: investorInsight,
          sentiment,
        };
      })
    );

    // Save to database
    await saveNewsArticles(processedArticles);

    return {
      success: true,
      count: processedArticles.length,
    };
  } catch (error) {
    console.error("Error aggregating news:", error);
    return {
      success: false,
      count: 0,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

// Helper function to generate slug
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .substring(0, 100);
}

// Get articles from database
export function getNewsArticles(limit: number = 50): NewsArticle[] {
  const db = getDb();
  if (!db) {
    // Database not available, return empty array
    return [];
  }

  try {
    const stmt = db.prepare(`
      SELECT * FROM news_articles 
      ORDER BY published_at DESC 
      LIMIT ?
    `);

    return stmt.all(limit) as NewsArticle[];
  } catch (error) {
    console.error("Error getting articles from database:", error);
    return [];
  }
}

// Check if aggregation is needed (last aggregation was more than 6 hours ago)
export function shouldAggregate(): boolean {
  const db = getDb();
  if (!db) {
    // Database not available, always return true to allow aggregation attempts
    return true;
  }

  try {
    const stmt = db.prepare(`
      SELECT MAX(created_at) as last_aggregation 
      FROM news_articles
    `);
    
    const result = stmt.get() as { last_aggregation: string | null };
    
    if (!result.last_aggregation) {
      return true; // No articles yet, need to aggregate
    }
    
    const lastAggregation = new Date(result.last_aggregation);
    const sixHoursAgo = new Date(Date.now() - 6 * 60 * 60 * 1000);
    
    return lastAggregation < sixHoursAgo;
  } catch (error) {
    console.error("Error checking aggregation status:", error);
    return true;
  }
}

// Get market sentiment statistics
export function getMarketSentiment(): {
  positive: number;
  neutral: number;
  negative: number;
  overall: "Positive" | "Neutral" | "Negative";
} {
  const db = getDb();
  if (!db) {
    // Database not available, return default neutral sentiment
    return {
      positive: 0,
      neutral: 0,
      negative: 0,
      overall: "Neutral",
    };
  }

  try {
    const stmt = db.prepare(`
      SELECT 
        COUNT(CASE WHEN sentiment = 'Positive' THEN 1 END) as positive,
        COUNT(CASE WHEN sentiment = 'Neutral' THEN 1 END) as neutral,
        COUNT(CASE WHEN sentiment = 'Negative' THEN 1 END) as negative
      FROM news_articles
      WHERE published_at >= datetime('now', '-7 days')
    `);

    const result = stmt.get() as {
      positive: number;
      neutral: number;
      negative: number;
    };

    const { positive, neutral, negative } = result;
    const total = positive + neutral + negative;

    let overall: "Positive" | "Neutral" | "Negative" = "Neutral";
    if (total > 0) {
      const positiveRatio = positive / total;
      const negativeRatio = negative / total;

      if (positiveRatio > 0.4) overall = "Positive";
      else if (negativeRatio > 0.4) overall = "Negative";
    }

    return {
      positive,
      neutral,
      negative,
      overall,
    };
  } catch (error) {
    console.error("Error getting market sentiment:", error);
    return {
      positive: 0,
      neutral: 0,
      negative: 0,
      overall: "Neutral",
    };
  }
}
