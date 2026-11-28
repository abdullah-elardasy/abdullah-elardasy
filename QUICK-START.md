# Quick Start - GitHub Pages Deployment

## 🚀 Deploy in 3 Steps

### Step 1: GitHub Repository Setup
```bash
# If you haven't already, initialize git and push to GitHub
git init
git add .
git commit -m "Configure for GitHub Pages deployment"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

### Step 2: Configure GitHub Settings

**Enable GitHub Pages:**
1. Go to: `https://github.com/YOUR-USERNAME/YOUR-REPO/settings/pages`
2. Under **Source**, select: **GitHub Actions**

**Add Secrets:**
1. Go to: `https://github.com/YOUR-USERNAME/YOUR-REPO/settings/secrets/actions`
2. Click **New repository secret** and add:

   **Secret 1:**
   - Name: `VITE_SUPABASE_URL`
   - Value: `https://xxxxx.supabase.co` (your Supabase project URL)

   **Secret 2:**
   - Name: `VITE_SUPABASE_ANON_KEY`
   - Value: `eyJxxx...` (your Supabase anon key)

### Step 3: Deploy
```bash
# Just push to main branch
git push

# Or manually trigger from Actions tab:
# https://github.com/YOUR-USERNAME/YOUR-REPO/actions
```

---

## ✅ Verify Deployment

Once the workflow completes (~4 minutes), visit:
```
https://inviteme.my.id/abdullah-elardasy/
```

Test these routes:
- `/abdullah-elardasy/` - Home
- `/abdullah-elardasy/writings` - Writings list
- `/abdullah-elardasy/about` - About page
- `/abdullah-elardasy/login` - Admin login

---

## 🧪 Test Locally Before Deploying

```bash
# Install dependencies
npm install

# Build production version
npm run build

# Preview (serves at http://localhost:4173/abdullah-elardasy/)
npm run preview
```

Open: `http://localhost:4173/abdullah-elardasy/`

---

## 📸 Add Author Photos

Place these files in the `public/` folder:
```
public/
├── author-1.jpg
├── author-2.jpg
└── author-3.jpg
```

Then commit and push:
```bash
git add public/author-*.jpg
git commit -m "Add author photos"
git push
```

---

## 🔄 Redeploy After Changes

```bash
# Make your changes
git add .
git commit -m "Your change description"
git push

# Deployment happens automatically!
```

---

## 🐛 Troubleshooting

**Deployment failing?**
```bash
# Check the Actions tab for errors:
https://github.com/YOUR-USERNAME/YOUR-REPO/actions

# Common fixes:
# 1. Make sure secrets are set correctly
# 2. Ensure package-lock.json is committed
# 3. Check Node.js version (using v20)
```

**Routes not working?**
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check that GitHub Pages source is "GitHub Actions"
- Verify basename is set in App.jsx

**Images not loading?**
- Ensure images are in `public/` folder
- Check that AuthorSlider uses `import.meta.env.BASE_URL`
- Look for 404 errors in browser DevTools

---

## 📚 More Help

See `DEPLOYMENT.md` for detailed documentation.

---

## ⚡ That's It!

Your portfolio is configured and ready to deploy. Just push to `main` and watch it go live! 🎉
