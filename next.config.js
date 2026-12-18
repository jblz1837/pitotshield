/**
 * Production custom domain uses root URLs; GitHub Pages preview uses /pitotshield.
 * Use a JavaScript config so actions/configure-pages recognizes and preserves
 * trailingSlash instead of generating an overriding default next.config.js.
 */
const normalize = (value) => {
  if (!value || value === "/") return undefined;
  return value.startsWith("/") ? value.replace(/\/$/, "") : `/${value.replace(/\/$/, "")}`;
};
const basePath = normalize(process.env.NEXT_PUBLIC_BASE_PATH);
/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath,
  assetPrefix: normalize(process.env.NEXT_PUBLIC_ASSET_PREFIX) ?? basePath,
  images: { unoptimized: true },
};
module.exports = nextConfig;
