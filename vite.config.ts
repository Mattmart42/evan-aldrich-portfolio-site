import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';

type SiteMeta = {
  title: string;
  description: string;
  siteUrl: string;
  socialImage: string;
  socialImageAlt: string;
  twitterHandle: string;
  locale: string;
  personName: string;
  jobTitle: string;
};

const ROOT_DIR = fileURLToPath(new URL('.', import.meta.url));
const META_PATH = resolve(ROOT_DIR, 'src/content/meta.json');

function toAbsoluteUrl(siteUrl: string, pathOrUrl: string): string {
  const base = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  return new URL(pathOrUrl, base).toString();
}

function seoHeadPlugin(): Plugin {
  return {
    name: 'seo-head-from-meta',
    transformIndexHtml(html, ctx) {
      if (!ctx.filename.endsWith('index.html')) {
        return html;
      }

      const meta = JSON.parse(readFileSync(META_PATH, 'utf-8')) as SiteMeta;
      const canonicalUrl = toAbsoluteUrl(meta.siteUrl, '/');
      const socialImageUrl = toAbsoluteUrl(meta.siteUrl, meta.socialImage);

      const personSchema = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: meta.personName,
        jobTitle: meta.jobTitle,
        description: meta.description,
        url: canonicalUrl,
        image: socialImageUrl,
      };

      const tags: HtmlTagDescriptor[] = [
        { tag: 'title', children: meta.title, injectTo: 'head' },
        {
          tag: 'meta',
          attrs: { name: 'description', content: meta.description },
          injectTo: 'head',
        },
        {
          tag: 'link',
          attrs: { rel: 'canonical', href: canonicalUrl },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { property: 'og:type', content: 'website' },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { property: 'og:site_name', content: meta.personName },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { property: 'og:title', content: meta.title },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { property: 'og:description', content: meta.description },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { property: 'og:url', content: canonicalUrl },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: socialImageUrl },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:alt', content: meta.socialImageAlt },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { property: 'og:locale', content: meta.locale },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:title', content: meta.title },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:description', content: meta.description },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: socialImageUrl },
          injectTo: 'head',
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:creator', content: meta.twitterHandle },
          injectTo: 'head',
        },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(personSchema),
          injectTo: 'head',
        },
      ];

      return { html, tags };
    },
  };
}

export default defineConfig({
  plugins: [react(), seoHeadPlugin()],
  resolve: {
    alias: {
      '@': resolve(ROOT_DIR, 'src'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(ROOT_DIR, 'index.html'),
        playground: resolve(ROOT_DIR, 'playground.html'),
      },
    },
  },
});
