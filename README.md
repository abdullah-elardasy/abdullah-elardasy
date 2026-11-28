# Abdullah Elardasy - Author & Literary Portfolio

A complete, production-ready personal author website built with React, Vite, Tailwind CSS, and Supabase. This platform serves as both a literary home for writer Abdullah Elardasy (@abdullah_elardasy) and a polished, reusable showcase template for author clients.

## ✨ Features

### Public-Facing Features
- **Home Page** with hero section, latest writings, featured works, and author CTAs
- **Writings Archive** with real-time search and category filtering
- **Article Reading View** with comfortable typography, share buttons, and reader comments
- **Works Showcase** with book excerpts in modal/drawer readers
- **About Page** with full biography and collaboration CTAs
- **Responsive Design** with mobile-first approach and smooth transitions
- **Pastel Literary Theme** optimized for reading and aesthetic appeal

### Reader Engagement
- **Comment System** - Readers can leave reflections on articles
- **Social Sharing** - WhatsApp, Twitter/X, and copy-link functionality
- **Direct Contact CTAs** - Instagram (@abdullah_elardasy) and WhatsApp (085704530262)

### Admin Dashboard (CMS)
- **Writings Management** - Create, edit, and manage blog posts/articles
- **Rich Text Editor** - React Quill for formatting content
- **File Import** - Import .txt or .md files directly into the editor
- **Works Management** - Manage books, anthologies, and projects
- **Comment Moderation** - View and delete reader comments
- **Image Uploads** - Direct upload to Supabase Storage
- **Draft/Published Status** - Control content visibility
- **Auto-generated Slugs** - URL-friendly slugs from titles
- **Reading Time Calculation** - Automatic estimation based on word count

## 🎨 Design System

### Color Palette (Pastel Editorial)
- **Main Background:** Warm Pastel Cream (#FAF8F5)
- **Surface/Cards:** Soft Ivory (#FFFFFF) and Pastel Mist (#F2EFE9)
- **Primary Accent:** Pastel Sage Green (#84A59D, hover: #6B8E86)
- **Secondary Accents:** Soft Dusty Rose (#F28482) & Pastel Peach (#F5CAC3)
- **Text:** Deep Warm Charcoal (#2B2D2F) and Muted Slate (#6C757D)

### Typography
- **Serif Font (Lora):** Headings and long-form reading
- **Sans-Serif Font (Plus Jakarta Sans):** Navigation, buttons, and metadata

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account (free tier works perfectly)

### Installation

1. **Clone or download this project**
   ```bash
   cd WebPenulis
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**

   a. Create a new project at [supabase.com](https://supabase.com)
   
   b. Go to SQL Editor in your Supabase dashboard
   
   c. Copy the entire content of `supabase_schema.sql` and run it
   
   d. Create the storage bucket:
      - Go to Storage in Supabase dashboard
      - The bucket `author-assets` should be created automatically by the SQL script
      - If not, create it manually and make it public

   e. Create an admin user:
      - Go to Authentication → Users in Supabase dashboard
      - Click "Add user" → "Create new user"
      - Enter your email and password
      - This user will have admin access to the CMS

4. **Configure environment variables**
   ```bash
   # Copy the example file
   copy .env.example .env
   ```

   Edit `.env` and add your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   Find these in Supabase Dashboard → Project Settings → API

5. **Run the development server**
   ```bash
   npm run dev
   ```

   The site will be available at `http://localhost:5173`

6. **Login to the admin dashboard**
   - Navigate to `/login`
   - Use the admin credentials you created in Supabase
   - Start creating content!

## 📁 Project Structure

```
WebPenulis/
├── src/
│   ├── components/
│   │   ├── admin/           # Admin dashboard components
│   │   │   ├── ManagePosts.jsx
│   │   │   ├── PostEditor.jsx
│   │   │   ├── ManageWorks.jsx
│   │   │   ├── WorkEditor.jsx
│   │   │   └── ManageComments.jsx
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── PostCard.jsx
│   │   ├── WorkCard.jsx
│   │   └── Toast.jsx
│   ├── pages/
│   │   ├── Home.jsx         # Landing page
│   │   ├── Writings.jsx     # Blog archive
│   │   ├── Article.jsx      # Single article view
│   │   ├── Works.jsx        # Books showcase
│   │   ├── About.jsx        # Author bio
│   │   ├── Login.jsx        # Admin login
│   │   └── Admin.jsx        # Admin dashboard
│   ├── lib/
│   │   ├── supabaseClient.js
│   │   └── utils.js         # Helper functions
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── supabase_schema.sql      # Database schema + seed data
├── .env.example
├── package.json
└── README.md
```

## 🗄️ Database Schema

### Tables

#### `posts`
- Stores blog posts and articles
- Fields: id, title, slug, category, excerpt, content, cover_url, reading_time, status, created_at, updated_at
- Categories: Short Story, Essay, Poetry, Journal, Book Review

#### `works`
- Stores books, anthologies, and literary projects
- Fields: id, title, type, year, synopsis, sample_chapter, cover_url, external_link, created_at

#### `comments`
- Stores reader comments on posts
- Fields: id, post_id, reader_name, content, created_at

### Storage Bucket
- **author-assets:** Stores cover images for posts and works

### Security (RLS)
- Public users can view published posts, all works, and all comments
- Public users can create comments
- Authenticated users (admin) can manage all content
- Authenticated users can upload/delete files in storage

## 🛠️ Admin Features

### Creating a Post
1. Go to Admin Dashboard → Writings tab
2. Click "New Post"
3. Option A: Type directly in the editor
4. Option B: Click "Import from File" to load a .txt or .md file
5. Fill in title (auto-generates slug), category, excerpt
6. Upload optional cover image
7. Write/format content in rich text editor
8. Set status (Draft or Published)
9. Click "Save Post"

### Creating a Work
1. Go to Admin Dashboard → Works tab
2. Click "New Work"
3. Fill in title, type, year, synopsis
4. Upload cover image
5. Add sample chapter/excerpt for readers to preview
6. Add external link (purchase/reading link) or leave blank for WhatsApp fallback
7. Click "Save Work"

### Moderating Comments
1. Go to Admin Dashboard → Comments tab
2. View all comments with post context
3. Delete spam or inappropriate comments

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub

2. Import project in Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. Configure environment variables in Vercel:
   - Add `VITE_SUPABASE_URL`
   - Add `VITE_SUPABASE_ANON_KEY`

4. Deploy! Vercel will automatically build and deploy your site

### Deploy to Netlify

1. Push your code to GitHub

2. Import project in Netlify:
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"

3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

4. Add environment variables in Netlify settings

5. Deploy!

### Custom Domain Setup

1. In Vercel/Netlify, go to Domain settings
2. Add your custom domain (e.g., `abdullahelardasy.com`)
3. Update DNS records as instructed
4. Enable HTTPS (automatic with Vercel/Netlify)

## 🎯 Customization for Other Authors

This template is designed to be easily customizable:

1. **Update Author Information:**
   - Edit `src/pages/Home.jsx` - Update hero content and bio
   - Edit `src/pages/About.jsx` - Update full biography
   - Edit `src/components/Navbar.jsx` - Update author name
   - Edit `src/components/Footer.jsx` - Update quote and social links

2. **Update Social Links:**
   - Replace Instagram: `@abdullah_elardasy` → your handle
   - Replace WhatsApp: `6285704530262` → your number
   - Format: `https://wa.me/YOUR_COUNTRY_CODE_AND_NUMBER`

3. **Update Branding:**
   - Edit `tailwind.config.js` to change color palette
   - Edit `index.html` to update page title and meta tags
   - Replace favicon in `public/` folder

4. **Add Google Analytics:**
   - Add tracking script to `index.html`

## 📧 Contact Information

**Abdullah Elardasy**
- Instagram: [@abdullah_elardasy](https://instagram.com/abdullah_elardasy)
- WhatsApp: [085704530262](https://wa.me/6285704530262)

## 📝 License

This project is open source and available for personal and commercial use by author clients.

## 🙏 Credits

Built with:
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase](https://supabase.com/)
- [React Quill](https://github.com/zenoamaro/react-quill)
- [Lucide React](https://lucide.dev/)
- [React Router](https://reactrouter.com/)

---

**Ready to write your story?** 📚✨
