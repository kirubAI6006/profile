// https://nuxt.com/docs/api/configuration/nuxt-config
// "/" locally and on AWS/Azure/GCP, "/<repo>/" on GitHub Pages.
const base = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  devtools: { enabled: true },
  nitro: {
    preset: 'static', // full static generation -> .output/public
    prerender: {
      // The interfaces are reachable from /modes and the floating switcher,
      // both of which the crawler can follow — but list them so a build never
      // silently ships without them.
      routes: ['/', '/modes', '/console', '/cloud', '/agent', '/ide', '/terminal'],
    },
  },
  routeRules: {
    // prerender index route
    '/': { prerender: true },
    // prerender all routes (optional: use crawler)
    '/*': { prerender: true },
  },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Kirubakaran Srinivasan',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0d0c0c' },
        {
          name: 'description',
          content:
            'Group Engineering Manager with 17+ years of experience in enterprise architecture, cybersecurity analytics, GenAI, LLMs, RAG, Agentic AI, MCP, and global delivery across AWS, Azure, and GCP.',
        },
        // Open Graph
        { property: 'og:type', content: 'website' },
        {
          property: 'og:title',
          content:
            'Kirubakaran Srinivasan | Group Engineering Manager · Enterprise Architecture & AI',
        },
        {
          property: 'og:description',
          content:
            'Group Engineering Manager with 17+ years of experience in enterprise architecture, cybersecurity analytics, GenAI, LLMs, RAG, Agentic AI, MCP, and global delivery across AWS, Azure, and GCP.',
        },
        // Absolute URL required by social crawlers (update if a custom domain is added).
        {
          property: 'og:image',
          content: 'https://kirubAI6006.github.io/profile/profile.jpg',
        },
        { property: 'og:url', content: 'https://kirubAI6006.github.io/profile/' },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          name: 'twitter:title',
          content:
            'Kirubakaran Srinivasan | Group Engineering Manager · Enterprise Architecture & AI',
        },
        {
          name: 'twitter:description',
          content:
            'Group Engineering Manager with 17+ years of experience in enterprise architecture, cybersecurity analytics, GenAI, LLMs, RAG, Agentic AI, MCP, and global delivery across AWS, Azure, and GCP.',
        },
        {
          name: 'twitter:image',
          content: 'https://kirubAI6006.github.io/profile/profile.jpg',
        },
      ],
      script: [
        {
          // Applies the stored theme before first paint, so an explicit light
          // or dark choice never flashes the other theme during hydration.
          innerHTML:
            "try{var t=localStorage.getItem('ks:theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}",
          tagPosition: 'head',
        },
      ],
      link: [
        // Absolute: a relative path would resolve to /console/favicon.ico on sub-pages.
        { rel: 'icon', type: 'image/x-icon', href: `${base}favicon.ico` },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
        },
      ],
    },
  },
})
