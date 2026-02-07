# Wanderlust Eats

![Wanderlust Eats](https://imgix.cosmicjs.com/24d78b40-044b-11f1-ac33-41545c854ef6-photo-1559314809-0d155014e29e-1770485620811.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, minimal food travel blog built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com). Explore culinary adventures from Bangkok to Oaxaca to Tokyo — beautifully presented with full-text search, category filtering, author profiles, and a responsive mobile-first design.

## Features

- 📝 Rich blog posts with markdown content rendering
- 🔍 Real-time search across all posts
- 🏷️ Category filtering (Street Food, Regional Cuisine, Food Markets)
- 👤 Author profile pages with bio and photo
- 📍 Location tags on every post
- 📱 Responsive mobile navigation with slide-out drawer
- ⚡ Server-side rendering for lightning-fast page loads
- 🖼️ Optimized images via imgix CDN
- 🎨 Clean, editorial design with warm amber accents

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=6987769234b144850dfe8046&clone_repository=6987789034b144850dfe806f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a complete content model for: A food travel blog with posts, authors, and categories
>
> Use the install_content_model action to create ALL object types AND demo content in one step. Include:
> 1. All necessary object types with appropriate metafields
> 2. 2-3 demo objects for each type with realistic content
> 3. Unsplash image URLs for thumbnails and file metafields (use real URLs like https://images.unsplash.com/photo-...)
>
> Remember to create types that are referenced by others FIRST (e.g., categories and authors before blog posts)."

### Code Generation Prompt

> "Next.js, modern, minimal, mobile nav, search posts"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) — Strict type safety
- [react-markdown](https://github.com/remarkjs/react-markdown) — Markdown rendering
- [remark-gfm](https://github.com/remarkjs/remark-gfm) — GitHub Flavored Markdown support

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0+)
- A [Cosmic](https://www.cosmicjs.com) account with the food travel blog content model

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd wanderlust-eats

# Install dependencies
bun install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Cosmic credentials

# Start development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Environment Variables

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching Posts with Linked Authors and Categories

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Post by Slug

```typescript
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post-slug' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Categories

```typescript
const { objects: categories } = await cosmic.objects
  .find({ type: 'categories' })
  .props(['id', 'title', 'slug', 'metadata'])
```

## Cosmic CMS Integration

This application uses three Cosmic object types:

| Object Type | Fields | Description |
|-------------|--------|-------------|
| **Posts** | Content (markdown), Featured Image (file), Author (object), Category (object), Location (text) | Blog articles about food travel |
| **Authors** | Title (text), Bio (textarea), Profile Photo (file) | Writer profiles |
| **Categories** | Name (text), Description (textarea) | Post classification |

Content is fetched server-side using the Cosmic SDK with `depth(1)` to resolve linked objects in a single query.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables (COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY)
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import in [Netlify](https://netlify.com)
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy

<!-- README_END -->