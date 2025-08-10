import withPWA from 'next-pwa';
import {fileURLToPath} from 'url';

// App Router + static export; PWA uses generated SW
const isDev = process.env.NODE_ENV === 'development';

const withPWAConfig = withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: isDev,
  fallbacks: {
    document: '/offline'
  }
});

export default withPWAConfig({
  experimental: { appDir: true },
  images: { unoptimized: true },
  output: 'export', // generate 'out' -> friendly for Vercel static host
});
