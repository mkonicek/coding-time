import { defineConfig } from 'astro/config'

export default defineConfig({
  srcDir: './',
  site: 'https://coding-time.co',
  trailingSlash: 'always',
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
})
