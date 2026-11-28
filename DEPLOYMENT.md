# GitHub Pages Deployment Guide

This project is configured to deploy to GitHub Pages under the subpath `/abdullah-elardasy/`.

## Live URL
Once deployed, the site will be available at:
```
https://inviteme.my.id/abdullah-elardasy
```

## Setup Instructions

### 1. GitHub Repository Settings

1. Go to your GitHub repository
2. Navigate to **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**

### 2. Configure GitHub Secrets

Add the following secrets to your repository:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add these two secrets:

   - **Name:** `VITE_SUPABASE_URL`
     - **Value:** Your Supabase project URL (e.g., `https://xxxxx.supabase.co`)

   - **Name:** `VITE_SUPABASE_ANON_KEY`
     - **Value:** Your Supabase anonymous/public key

### 3. Trigger Deployment

The deployment will automatically trigger when you:
- Push to the `main` branch
- Merge a pull request into `main`

You can also manually trigger a deployment:
1. Go to **Actions** tab
2. Select **Deploy to GitHub Pages** workflow
3. Click **Run workflow**

## Configuration Details

### Base Path
The app is configured with `base: '/abdullah-elardasy/'` in `vite.config.js`.

### React Router Basename
All routes work under the subpath using:
```jsx
<BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
```

### Asset Paths
All public assets (images, etc.) use `import.meta.env.BASE_URL` prefix:
```jsx
src={`${import.meta.env.BASE_URL}author-1.jpg`}
```

### SPA Routing on GitHub Pages
The workflow copies `index.html` to `404.html` so direct navigation to routes like:
- `/abdullah-elardasy/writings`
- `/abdullah-elardasy/writings/sunan-kaliotek`
- `/abdullah-elardasy/about`

...will work correctly even when refreshing the page.

## Local Development

To test the production build locally with the correct base path:

```bash
# Build the app
npm run build

# Preview the build (Vite will serve with correct base path)
npm run preview
```

The preview server will serve the app at:
```
http://localhost:4173/abdullah-elardasy/
```

## Deployment Workflow

The `.github/workflows/deploy.yml` workflow:

1. ✅ Checks out the repository
2. ✅ Sets up Node.js 20
3. ✅ Installs dependencies with `npm ci`
4. ✅ Builds the Vite app with Supabase environment variables
5. ✅ Copies `index.html` to `404.html` for SPA routing
6. ✅ Uploads the `dist/` folder as a Pages artifact
7. ✅ Deploys to GitHub Pages

## Verifying Deployment

After deployment:

1. Check the **Actions** tab for build status
2. Once complete, visit: `https://inviteme.my.id/abdullah-elardasy`
3. Test all routes:
   - Home: `/abdullah-elardasy/`
   - Writings: `/abdullah-elardasy/writings`
   - Article: `/abdullah-elardasy/writings/[slug]`
   - Works: `/abdullah-elardasy/works`
   - About: `/abdullah-elardasy/about`
   - Login: `/abdullah-elardasy/login`
   - Admin: `/abdullah-elardasy/admin`

## Troubleshooting

### Assets not loading
- Ensure all public assets use `${import.meta.env.BASE_URL}` prefix
- Check browser console for 404 errors

### Routes returning 404
- Verify `404.html` exists in the deployed `dist/` folder
- Check that `basename` is set correctly in `App.jsx`

### Environment variables not working
- Confirm secrets are set in GitHub repository settings
- Secret names must match exactly: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Secrets are only available during the build step

### Build fails
- Check the Actions tab for error logs
- Ensure `package-lock.json` is committed
- Verify Node.js version compatibility (using v20)

## Rollback

To rollback to a previous deployment:
1. Go to **Actions** tab
2. Find the successful deployment you want to restore
3. Click **Re-run jobs**

## Custom Domain (Optional)

If using a custom domain like `inviteme.my.id`:

1. Add a `CNAME` file to `public/` folder:
   ```
   inviteme.my.id
   ```

2. Update DNS settings to point to GitHub Pages
3. Update `vite.config.js` to use root path if hosting at domain root:
   ```js
   base: '/', // instead of '/abdullah-elardasy/'
   ```

## Notes

- The workflow uses `actions/upload-pages-artifact@v3` and `actions/deploy-pages@v4`
- Deployment typically takes 1-3 minutes
- GitHub Pages has a soft limit of 1GB for site size
- Build output is in `dist/` directory (gitignored)
