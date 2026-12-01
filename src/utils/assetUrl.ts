// The ONE way to reference a file from /public (images, logo).
//
// Never write '/images/...' in a component: a leading slash points at the domain root
// and breaks when the site is hosted under a subpath (GitHub Pages project sites, for
// example https://<user>.github.io/<repo>/). Vite exposes the configured base as
// import.meta.env.BASE_URL ('/' by default, '/<repo>/' when built with a base), and it
// always ends with a slash. Pass paths relative to /public, e.g. 'images/x.webp'.
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
