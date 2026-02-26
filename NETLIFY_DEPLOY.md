# Netlify Deployment Guide

## Setup Complete ✅

The following files have been created/updated:
- `netlify.toml` - Netlify configuration
- `.netlifyignore` - Files to exclude from deployment
- `@netlify/plugin-nextjs` - Installed

## Deployment Steps

### Option 1: Deploy via Netlify Dashboard

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your Git repository (GitHub/GitLab/Bitbucket)
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Node version**: `20` (set in Environment variables)
5. Click "Deploy site"

### Option 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## Common Issues & Fixes

### Issue 1: Build Fails
**Error**: "Module not found" or build errors
**Fix**: 
- Make sure all dependencies are in `package.json`
- Run `npm install` before deploying
- Check Node version is 20

### Issue 2: 404 Errors on Routes
**Error**: Pages show 404 when navigating
**Fix**: 
- The `@netlify/plugin-nextjs` should handle this automatically
- Make sure `netlify.toml` is in the root directory
- Check that the plugin is installed: `npm list @netlify/plugin-nextjs`

### Issue 3: API Routes Not Working
**Error**: API routes return 404
**Fix**:
- API routes should work automatically with the plugin
- Check that routes are in `src/app/api/` directory
- Verify the route structure matches Next.js 14 App Router format

### Issue 4: Environment Variables
**Error**: Missing environment variables
**Fix**:
- Go to Netlify Dashboard → Site settings → Environment variables
- Add your variables:
  - `DATABASE_URL` (if using database)
  - `NEXTAUTH_SECRET` (if using auth)
  - Any other `.env` variables

### Issue 5: Redirect Not Working
**Error**: Root `/` doesn't redirect to `/orders`
**Fix**:
- The redirect in `src/app/page.tsx` should work
- If not, check Netlify Functions logs in dashboard

## Verification Checklist

After deployment, verify:
- [ ] Site loads at root URL
- [ ] Navigation works (all pages accessible)
- [ ] API routes respond (check `/api/health`)
- [ ] No console errors in browser
- [ ] Build logs show no errors

## Next Steps

1. **Set up environment variables** in Netlify dashboard
2. **Configure custom domain** (if needed)
3. **Set up password protection** (Site settings → Access control)
4. **Monitor build logs** for any issues

## Troubleshooting

If the site still doesn't work:

1. **Check build logs** in Netlify dashboard
2. **Verify Node version** is set to 20
3. **Clear build cache** (Site settings → Build & deploy → Clear cache)
4. **Check Netlify Functions logs** for API route errors

For more help, see [Netlify Next.js Documentation](https://docs.netlify.com/integrations/frameworks/nextjs/)
