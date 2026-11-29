import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import remarkHideTodo from './src/lib/remark-hide-todo.mjs';

export default defineConfig({
  // TODO: set to the live URL once deployed (used for the sitemap and share links)
  site: 'https://example.com',
  markdown: { processor: unified({ remarkPlugins: [remarkHideTodo] }) },
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
