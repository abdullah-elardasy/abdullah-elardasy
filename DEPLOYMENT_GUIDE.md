# 🚀 Deployment Guide - Production Setup

Complete guide for deploying your author portfolio to production with custom domain.

## 📋 Pre-Deployment Checklist

Before deploying, ensure you've completed:

- [ ] Supabase project is set up and database schema is running
- [ ] At least 2-3 posts are published (site looks alive)
- [ ] At least 1 work/book is added
- [ ] All social links are updated with your information
- [ ] Author biography is written
- [ ] `.env` file is configured and tested locally
- [ ] Site tested thoroughly on `localhost:5173`

## 🌐 Option 1: Deploy to Vercel (Recommended)

Vercel offers the best performance for React/Vite apps with automatic HTTPS and global CDN.

### Step 1: Prepare Repository

```bash
# Initialize git (if not already)
git init

# Create .gitignore (already created in project)

# Add and commit files
git add .
git commit -m "Initial commit - Author portfolio website"

# Create GitHub repository and push
# Go to github.com → New repository → Create
git remote add origin https://github.com/your-username/author-portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" or "Login" (use GitHub account)
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Configure project:
   - **Framework Preset:** Vite (auto-detected)
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `dist` (auto-detected)

### Step 3: Add Environment Variables

In Vercel project settings:

1. Click "Environment Variables" tab
2. Add these variables:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |

3. Click "Save"

### Step 4: Deploy

1. Click "Deploy"
2. Wait 2-3 minutes for build
3. Your site is live! 🎉

You'll get a URL like: `https://author-portfolio-xxxxx.vercel.app`

### Step 5: Set Up Custom Domain (Optional)

1. Buy a domain from:
   - [Namecheap](https://namecheap.com) (Recommended)
   - [Google Domains](https://domains.google)
   - [Cloudflare](https://cloudflare.com)

2. In Vercel:
   - Go to Project Settings → Domains
   - Click "Add"
   - Enter your domain: `abdullahelardasy.com`
   - Follow DNS configuration instructions

3. Update DNS records (at your domain registrar):
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

4. Wait 24-48 hours for DNS propagation
5. HTTPS is automatic! ✅

---

## 🔷 Option 2: Deploy to Netlify

Netlify is another excellent option with similar features.

### Step 1: Prepare Repository

Same as Vercel Step 1 above (push to GitHub)

### Step 2: Deploy on Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Sign Up" or "Login"
3. Click "Add new site" → "Import an existing project"
4. Choose "GitHub" and authorize
5. Select your repository

### Step 3: Configure Build Settings

```
Build command: npm run build
Publish directory: dist
```

### Step 4: Add Environment Variables

1. Click "Site settings" → "Environment variables"
2. Click "Add a variable"
3. Add:
   - `VITE_SUPABASE_URL` = your Supabase URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key

### Step 5: Deploy

1. Click "Deploy site"
2. Wait 2-3 minutes
3. Your site is live!

You'll get a URL like: `https://random-name-12345.netlify.app`

### Step 6: Custom Domain

1. Click "Domain settings" → "Add custom domain"
2. Enter your domain
3. Follow DNS configuration instructions
4. HTTPS is automatic!

---

## 🔧 Option 3: Deploy to Your Own Server (VPS)

For advanced users who want full control.

### Requirements
- Ubuntu/Debian VPS (DigitalOcean, Linode, AWS)
- Domain name pointed to your server IP
- Basic Linux knowledge

### Step 1: Build the Project Locally

```bash
npm run build
```

This creates a `dist` folder with static files.

### Step 2: Set Up Server

```bash
# SSH into your server
ssh root@your-server-ip

# Update system
apt update && apt upgrade -y

# Install Nginx
apt install nginx -y

# Install Certbot for HTTPS
apt install certbot python3-certbot-nginx -y
```

### Step 3: Upload Files

```bash
# From your local machine
scp -r dist/* root@your-server-ip:/var/www/author-portfolio/
```

### Step 4: Configure Nginx

```bash
# On server
nano /etc/nginx/sites-available/author-portfolio
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name abdullahelardasy.com www.abdullahelardasy.com;
    root /var/www/author-portfolio;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

Enable site:

```bash
ln -s /etc/nginx/sites-available/author-portfolio /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

### Step 5: Enable HTTPS

```bash
certbot --nginx -d abdullahelardasy.com -d www.abdullahelardasy.com
```

Follow prompts and choose "Redirect HTTP to HTTPS"

---

## 🔒 Security Best Practices

### 1. Environment Variables
- ✅ Never commit `.env` to Git (it's in `.gitignore`)
- ✅ Use different Supabase projects for dev/production
- ✅ Regenerate Supabase keys if accidentally exposed

### 2. Supabase Security
- ✅ Enable Row Level Security (RLS) - already configured
- ✅ Review RLS policies in Supabase dashboard
- ✅ Use strong passwords for admin accounts
- ✅ Enable 2FA in Supabase dashboard

### 3. Domain Security
- ✅ Enable HTTPS (automatic with Vercel/Netlify)
- ✅ Set up DNSSEC if your registrar supports it
- ✅ Consider Cloudflare for additional DDoS protection

---

## 📊 Post-Deployment Setup

### 1. Set Up Analytics

#### Google Analytics (Free)
1. Go to [analytics.google.com](https://analytics.google.com)
2. Create property
3. Get tracking ID
4. Add to `index.html` before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 2. Set Up Uptime Monitoring

Use [UptimeRobot](https://uptimerobot.com) (free):
1. Create account
2. Add HTTP(S) monitor
3. Enter your domain
4. Get alerts if site goes down

### 3. Performance Optimization

#### Enable Caching Headers (Vercel)
Create `vercel.json` in project root:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

#### Image Optimization
- Compress images before uploading (use [TinyPNG](https://tinypng.com))
- Use WebP format when possible
- Keep cover images under 500KB

---

## 🔄 Continuous Deployment

### Automatic Deployments

Both Vercel and Netlify offer automatic deployments:

1. Push code to GitHub:
   ```bash
   git add .
   git commit -m "Update content"
   git push
   ```

2. Site automatically rebuilds and deploys (2-3 minutes)

### Preview Deployments

- Every pull request gets a preview URL
- Test changes before merging to main
- Share preview with others for feedback

---

## 🐛 Troubleshooting Production Issues

### Site Not Loading
1. Check DNS propagation: [whatsmydns.net](https://whatsmydns.net)
2. Check Vercel/Netlify deployment logs
3. Verify environment variables are set

### Admin Login Not Working
1. Check Supabase project is active (not paused)
2. Verify environment variables in production
3. Check browser console for errors

### Images Not Uploading
1. Check Supabase storage bucket exists
2. Verify bucket is public
3. Check storage policies in Supabase

### Build Failures
1. Check deployment logs in Vercel/Netlify
2. Ensure all dependencies are in `package.json`
3. Try building locally: `npm run build`

---

## 📱 Mobile Testing

Test your site on:
- [ ] iPhone Safari
- [ ] Android Chrome
- [ ] iPad
- [ ] Desktop Chrome, Firefox, Safari, Edge

Use [BrowserStack](https://browserstack.com) for comprehensive testing.

---

## 🎯 SEO Checklist

After deployment:

- [ ] Submit sitemap to Google Search Console
- [ ] Add meta descriptions to key pages
- [ ] Set up OpenGraph tags for social sharing
- [ ] Create `robots.txt` file
- [ ] Verify mobile-friendliness (Google test)
- [ ] Check page speed (PageSpeed Insights)

---

## 📧 Support

For deployment help:

**Abdullah Elardasy**
- Instagram: [@abdullah_elardasy](https://instagram.com/abdullah_elardasy)
- WhatsApp: [085704530262](https://wa.me/6285704530262)

---

**Your author portfolio is now live and ready to reach readers worldwide! 🌍📚✨**
