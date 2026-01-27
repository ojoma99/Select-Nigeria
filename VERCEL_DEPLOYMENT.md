# Vercel Deployment Notes

## Build Configuration

The project is configured to build successfully on Vercel:
- Uses `--webpack` flag to avoid Turbopack issues with native modules
- Database code is conditionally loaded (won't break if unavailable)
- All Server Actions are properly async

## Database Configuration

The news aggregator feature uses `better-sqlite3` for local database storage. This native module **does not work on Vercel's serverless environment**.

### Current Implementation

The code has been configured to gracefully handle the absence of the database:
- Database functions return empty arrays/default values when the database is unavailable
- The dashboard will show "No articles available" when the database isn't accessible
- News aggregation will still attempt to fetch from NewsAPI but won't persist to database

### For Production on Vercel

To enable full news aggregation functionality on Vercel, consider:
1. **Use Vercel Postgres** - Replace SQLite with Vercel's managed Postgres database
2. **Use an external database service** - Such as Supabase, PlanetScale, or Neon
3. **Use Vercel KV (Redis)** - For caching news articles instead of SQLite

### Environment Variables Required

- `NEWSAPI_KEY` - Your NewsAPI.org API key
- `OPENAI_API_KEY` - Your OpenAI API key (optional, for AI insights)

The application will build and deploy successfully without the database, but the news aggregation features will be limited.

## Local Build Issues

If you encounter font fetching errors during local builds (e.g., `ECONNREFUSED`), this is typically a local network/proxy configuration issue. Vercel builds have internet access and will fetch fonts successfully. The build will work correctly on Vercel even if it fails locally due to network issues.
