# Kaushik M. Harne — Personal Portfolio

A clean, responsive personal portfolio and editorial-style blog built with **Next.js App Router**, **TypeScript** and plain CSS.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

## Where to make changes

- `app/page.tsx` — homepage sections and profile copy
- `app/globals.css` — colours, typography, layout and responsive styling
- `data/articles.ts` — add, edit or remove article cards
- `app/layout.tsx` — website title and search-engine description

## Publishing your own articles

The three article cards currently contain sample editorial copy, not published articles.
Edit `data/articles.ts` to add your real article titles, summaries and categories. To make
each card open a full article page, you can later add dynamic routes such as
`app/articles/[slug]/page.tsx` and store article content in Markdown or a CMS.

## Contact details included
- Email: Kaushikharne1@gmail.com
- Phone: +91 96731 75197
- Designation: Assistant Professor

## Deployment

You can deploy this project on Vercel:
1. Create a GitHub repository and upload the project files.
2. Import the repository at https://vercel.com/new.
3. Keep the framework preset as Next.js and deploy.

Before publishing, review the profile copy and replace all sample article entries with your own work.
