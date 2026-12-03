import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';

const SITEMAP_PATHS = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/shop', changefreq: 'weekly', priority: '0.9' },
  { path: '/services', changefreq: 'monthly', priority: '0.9' },
  { path: '/studio', changefreq: 'monthly', priority: '0.8' },
  { path: '/gallery', changefreq: 'monthly', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/how-it-works', changefreq: 'monthly', priority: '0.7' },
  { path: '/faqs', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.9' },
  { path: '/track', changefreq: 'weekly', priority: '0.6' },
  { path: '/product-details?product=reflective-cargo-overall', changefreq: 'monthly', priority: '0.8' },
  { path: '/product-details?product=heavyweight-corporate-hoodie', changefreq: 'monthly', priority: '0.8' },
  { path: '/product-details?product=executive-pique-polo', changefreq: 'monthly', priority: '0.8' },
  { path: '/product-details?product=heavyweight-crewneck-tshirt', changefreq: 'monthly', priority: '0.8' },
  { path: '/product-details?product=two-piece-reflective-worksuit', changefreq: 'monthly', priority: '0.8' },
  { path: '/product-details?product=ceramic-mugs-drinkware', changefreq: 'monthly', priority: '0.7' },
  { path: '/product-details?product=executive-gift-set', changefreq: 'monthly', priority: '0.7' },
  { path: '/product-details?product=high-vis-safety-vest', changefreq: 'monthly', priority: '0.8' },
  { path: '/product-details?product=branded-golf-umbrella', changefreq: 'monthly', priority: '0.7' },
  { path: '/product-details?product=industrial-safety-helmet', changefreq: 'monthly', priority: '0.8' },
  { path: '/shop?category=ppe-industrial-workwear', changefreq: 'weekly', priority: '0.8' },
  { path: '/shop?category=corporate-office-wear', changefreq: 'weekly', priority: '0.8' },
  { path: '/shop?category=hospitality-hotels-restaurants', changefreq: 'weekly', priority: '0.8' },
  { path: '/shop?category=school-kids-wear', changefreq: 'weekly', priority: '0.9' },
  { path: '/shop?category=sportswear-team-apparel', changefreq: 'weekly', priority: '0.8' },
  { path: '/shop?category=custom-apparel-promotional', changefreq: 'weekly', priority: '0.8' },
  { path: '/shop?category=corporate-printing-stationery', changefreq: 'weekly', priority: '0.8' },
  { path: '/shop?category=large-format-signage', changefreq: 'weekly', priority: '0.8' },
];

function normalizeValidSiteUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed || trimmed === 'MY_APP_URL') return null;
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    if (!parsed.hostname.includes('.') && parsed.hostname !== 'localhost') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function resolveSiteUrl(env: Record<string, string>): string {
  const candidates = [
    env.VITE_SITE_URL,
    env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined,
    env.VERCEL_URL ? `https://${env.VERCEL_URL}` : undefined,
    env.APP_URL,
  ];
  for (const candidate of candidates) {
    const valid = normalizeValidSiteUrl(candidate);
    if (valid) return valid;
  }
  return 'https://pushvantage.co.ke';
}

function seoHostingPlugin(siteUrl: string, googleSiteVerification: string): Plugin {
  const today = new Date().toISOString().split('T')[0];

  return {
    name: 'push-vantage-seo-hosting',
    transformIndexHtml(html) {
      let updated = html.replace(/https:\/\/pushvantage\.co\.ke/g, siteUrl);
      if (googleSiteVerification) {
        const escaped = googleSiteVerification.replace(/"/g, '&quot;');
        updated = updated.replace(
          '</head>',
          `    <meta name="google-site-verification" content="${escaped}" />\n  </head>`
        );
      }
      return updated;
    },
    generateBundle() {
      const robotsTxt = [
        '# Robots configuration for Push Vantage Ltd',
        'User-agent: *',
        'Allow: /',
        'Disallow: /cart',
        '',
        'User-agent: Googlebot',
        'Allow: /',
        '',
        'User-agent: Googlebot-Image',
        'Allow: /images/',
        'Allow: /assets/',
        '',
        `Sitemap: ${siteUrl}/sitemap.xml`,
        '',
      ].join('\n');

      const sitemapEntries = SITEMAP_PATHS.map(
        ({ path: routePath, changefreq, priority }) => `  <url>
    <loc>${siteUrl}${routePath}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
      ).join('\n');

      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: robotsTxt,
      });

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemapXml,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = resolveSiteUrl(env);
  const googleSiteVerification = (env.VITE_GOOGLE_SITE_VERIFICATION || '').trim();

  return {
    plugins: [react(), tailwindcss(), seoHostingPlugin(siteUrl, googleSiteVerification)],
    resolve: {
      alias: {
        '@': path.resolve('.'),
      },
    },
    build: {
      target: 'es2020',
      minify: 'esbuild' as const,
      cssCodeSplit: true,
      chunkSizeWarningLimit: 1200,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'vendor-react';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
