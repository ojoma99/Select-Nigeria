# Vercel Deployment Guide (GitHub → Vercel)

## Step 1: Create a new GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `invest-nigeria` (or your preferred name)
3. Description: "Investment platform for Nigeria — trade opportunities, export hubs, and market insights"
4. Choose **Public** or **Private**
5. **Do NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 2: Push your code to GitHub

In your terminal, from the project root (`C:\Users\Ojoma\Desktop\invest-nigeria`):

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Make your first commit
git commit -m "Initial commit: Invest Nigeria platform"

# Add your GitHub repo as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/invest-nigeria.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** If you get authentication errors, you may need to:
- Use a Personal Access Token instead of password
- Or set up SSH keys: [GitHub SSH setup guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

## Step 3: Deploy to Vercel

### Option A: Via Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in (or create an account)
2. Click **Add New...** → **Project**
3. Import your GitHub repository:
   - If prompted, authorize Vercel to access your GitHub account
   - Find and select `invest-nigeria` from your repositories list
   - Click **Import**

4. **Configure Project:**
   - **Framework Preset:** Next.js (should auto-detect)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** `npm run build` (auto-filled)
   - **Output Directory:** `.next` (auto-filled)
   - **Install Command:** `npm install` (auto-filled)

5. **Add Environment Variables:**
   - Click **Environment Variables**
   - Add the following:
     - **Name:** `NEWSAPI_KEY`
     - **Value:** Your NewsAPI key from [newsapi.org](https://newsapi.org/register)
     - **Environment:** Production, Preview, Development (select all)
     - Click **Add**
   
   - **Optional:** Add OpenAI key for AI insights:
     - **Name:** `OPENAI_API_KEY`
     - **Value:** Your OpenAI API key
     - **Environment:** Production, Preview, Development (select all)
     - Click **Add**

6. Click **Deploy**

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI globally (one-time)
npm i -g vercel

# From your project directory
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? invest-nigeria
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add NEWSAPI_KEY
# (paste your key when prompted)

vercel env add OPENAI_API_KEY
# (paste your key when prompted, optional)

# Deploy to production
vercel --prod
```

## Step 4: Verify deployment

1. After deployment completes, Vercel will provide a URL like:
   - `https://invest-nigeria.vercel.app`
2. Visit the URL and test:
   - Homepage loads
   - `/trade` page displays export opportunities
   - `/dashboard` shows news (may show "No articles" if database isn't available — this is expected)

## Post-deployment: Connect GitHub for auto-deploys

1. In Vercel dashboard → Your Project → **Settings** → **Git**
2. Ensure **Production Branch** is set to `main`
3. **Automatic deployments** should be enabled:
   - Every push to `main` → Production
   - Pull requests → Preview deployments

## Important Notes

### SQLite Database (`better-sqlite3`)

This project uses `better-sqlite3` for local news persistence. **Vercel's serverless runtime does not support native SQLite modules.**

**What happens:**
- The app will deploy successfully
- Database operations will gracefully fail (no errors)
- The news dashboard will work but won't persist articles between deployments
- News aggregation will still fetch from NewsAPI, but won't save to database

**If you need persistence:**
- Consider migrating to **Vercel Postgres** (recommended)
- Or use **Vercel KV** (Redis) for caching
- Or use an external database like **Supabase** or **PlanetScale**

### Runtime Configuration

The news aggregation API route is configured to use Node.js runtime:
- `src/app/api/aggregate-news/route.ts` → `export const runtime = "nodejs";`

This ensures compatibility with native modules if they become available.

## Troubleshooting

**Build fails:**
- Check that all dependencies are in `package.json`
- Ensure `next.config.ts` doesn't have syntax errors
- Review build logs in Vercel dashboard

**Environment variables not working:**
- Ensure variables are added for the correct environment (Production/Preview/Development)
- Redeploy after adding new variables

**Database errors:**
- Expected if SQLite isn't available — the app handles this gracefully
- Check logs in Vercel dashboard → Functions → View Function Logs

## Next Steps

- Set up a custom domain (Vercel → Settings → Domains)
- Configure analytics (optional)
- Set up monitoring/alerts

