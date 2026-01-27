# News Aggregator Setup Guide

This automated news aggregator fetches news from NewsAPI.org, generates AI-powered investor insights, analyzes sentiment, and stores everything in a SQLite database with ISR (Incremental Static Regeneration) that updates every 24 hours.

## Features

✅ **Automated News Fetching**: Fetches news from NewsAPI.org with query "Nigeria Investment"  
✅ **Source Credibility**: Filters for trusted Nigerian sources (SEC, CBN, reputable financial outlets)  
✅ **AI-Powered Insights**: Uses OpenAI to generate one-sentence "Investor Insight" for each article  
✅ **Sentiment Analysis**: Classifies news as Positive, Neutral, or Negative  
✅ **ISR Dashboard**: Updates automatically every 24 hours  
✅ **Market Sentiment Component**: Visual display of sentiment trends  
✅ **Manual Trigger**: Button to manually trigger news aggregation  

## Prerequisites

1. **NewsAPI.org Account**: Get a free API key from [https://newsapi.org/](https://newsapi.org/)
2. **OpenAI API Key**: Get an API key from [https://platform.openai.com/](https://platform.openai.com/)

## Setup Instructions

### 1. Install Dependencies

Dependencies are already installed:
- `better-sqlite3` - SQLite database
- `openai` - OpenAI API client

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
# NewsAPI.org API Key
NEWSAPI_KEY=your_newsapi_key_here

# OpenAI API Key (for AI-powered insights and sentiment analysis)
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Database Initialization

The database will be automatically created on first run in the `/data` directory:
- `data/news.db` - SQLite database file
- The database schema is automatically created when the app starts

### 4. Access the Dashboard

Navigate to `/dashboard` to view:
- Market sentiment analysis
- Latest aggregated news articles
- Investor insights for each article
- Manual aggregation trigger button

## How It Works

### News Aggregation Flow

1. **Fetch News**: Server action fetches articles from NewsAPI.org with query "Nigeria Investment"
2. **Source Filtering**: Filters for trusted Nigerian sources (SEC, CBN, reputable outlets)
3. **AI Processing**: For each article:
   - Generates an "Investor Insight" (1 sentence explaining why it matters)
   - Analyzes sentiment (Positive/Neutral/Negative)
4. **Database Storage**: Saves processed articles to SQLite database
5. **ISR Revalidation**: Dashboard automatically revalidates every 24 hours

### Trusted Sources

The aggregator prioritizes these Nigerian sources:
- SEC Nigeria (sec.gov.ng)
- Central Bank of Nigeria (cbn.gov.ng)
- Punch Nigeria (punchng.com)
- BusinessDay (businessday.ng)
- Vanguard (vanguardngr.com)
- ThisDay (thisdaylive.com)
- Guardian Nigeria (guardian.ng)
- Premium Times (premiumtimesng.com)
- Nairametrics (nairametrics.com)
- The Cable (thecable.ng)
- Nigerian Stock Exchange (nigerianstockexchange.com)

Also includes major international financial sources:
- Reuters
- Bloomberg
- Financial Times
- Wall Street Journal

### Sentiment Analysis

Sentiment is determined by analyzing:
- Article title
- Description
- Generated investor insight

Classification:
- **Positive**: Growth, opportunities, positive developments
- **Negative**: Risks, declines, concerns, warnings
- **Neutral**: Balanced or informational content

### Market Sentiment Component

The Market Sentiment component shows:
- Overall sentiment (Positive/Neutral/Negative) based on last 7 days
- Count of articles by sentiment type
- Visual progress bars for each sentiment category

## API Routes

### POST `/api/aggregate-news`

Manually trigger news aggregation:

```bash
curl -X POST http://localhost:3000/api/aggregate-news
```

Returns:
```json
{
  "success": true,
  "message": "Successfully aggregated 25 articles",
  "count": 25
}
```

## Server Actions

### `triggerNewsAggregation()`

Server action to trigger news aggregation and revalidate pages:

```typescript
import { triggerNewsAggregation } from "@/app/actions/news-actions";

const result = await triggerNewsAggregation();
// { success: true, count: 25, error: undefined }
```

## Database Schema

```sql
CREATE TABLE news_articles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  source TEXT NOT NULL,
  source_url TEXT,
  published_at TEXT NOT NULL,
  description TEXT,
  content TEXT,
  investor_insight TEXT,
  sentiment TEXT CHECK(sentiment IN ('Positive', 'Neutral', 'Negative')),
  category TEXT,
  image_url TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

## ISR Configuration

The dashboard uses Next.js ISR (Incremental Static Regeneration):

```typescript
export const revalidate = 86400; // 24 hours in seconds
```

This means:
- Pages are statically generated at build time
- Pages are regenerated at most once every 24 hours
- Pages can be manually revalidated via API routes or server actions

## Troubleshooting

### No articles appearing

1. Check that `NEWSAPI_KEY` is set correctly
2. Verify NewsAPI.org account is active (free tier has limits)
3. Check browser console for errors
4. Try manual aggregation via the button

### AI insights not generating

1. Check that `OPENAI_API_KEY` is set correctly
2. Verify OpenAI account has credits
3. Check API rate limits
4. System will fall back to simple summaries if AI fails

### Database errors

1. Ensure `/data` directory is writable
2. Check file permissions
3. Delete `data/news.db` to reset database

## Production Considerations

### For Production Deployment

1. **Database**: Consider migrating to PostgreSQL for production
2. **Caching**: Add Redis for better performance
3. **Rate Limiting**: Implement rate limiting for API routes
4. **Error Monitoring**: Add error tracking (Sentry, etc.)
5. **Background Jobs**: Use a job queue (Bull, BullMQ) for aggregation
6. **API Keys**: Use secure secret management (Vercel Secrets, AWS Secrets Manager)

### Nigerian Stock Market Integration

For stock-specific opportunities, you can extend this system to:
- Scrape Nigerian Stock Exchange (NSE) data
- Integrate with financial data APIs
- Add real-time price tracking
- Combine news sentiment with stock performance

## Next Steps

1. Set up environment variables
2. Run the development server: `npm run dev`
3. Visit `/dashboard` to see the aggregator in action
4. Manually trigger aggregation to test
5. Monitor sentiment trends over time

## Support

For issues or questions, check:
- NewsAPI.org documentation: https://newsapi.org/docs
- OpenAI API documentation: https://platform.openai.com/docs
- Next.js ISR documentation: https://nextjs.org/docs/app/building-your-application/data-fetching/incremental-static-regeneration
