import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import remarkHideTodo from './src/lib/remark-hide-todo.mjs';

export default defineConfig({
  site: 'https://agentic-ai-portfolio-three.vercel.app', // change if you add your own domain
  markdown: { processor: unified({ remarkPlugins: [remarkHideTodo] }) },
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/waitlist/') })],
  vite: { plugins: [tailwindcss()] },
});
