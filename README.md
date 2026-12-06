# Coding time

A static Astro blog. Posts live in `content/blog/<post>/index.md`; the folder name is the post URL. Keep each post's images beside its Markdown file.

```sh
npm install
npm run dev
npm run build
```

Vercel detects Astro automatically. Pushes to non-production branches receive preview deployments; merging into the configured production branch publishes the site.
