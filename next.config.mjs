/** @type {import('next').NextConfig} */
// The site is served from the root of its own domain, https://cofasupport.com (GitHub Pages
// custom domain since 2026-11-30), so there is no base path. Before that it lived under
// vredrick.github.io/cofa-support/, which now redirects here. NEXT_PUBLIC_BASE_PATH stays as
// an empty string so the components that prefix raw <img>/<a> URLs keep working unchanged.
const basePath = '';

const nextConfig = {
  output: 'export',
  // Export each route as <route>/index.html so GitHub Pages serves /privacy/ and /support/.
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
