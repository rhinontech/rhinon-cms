/**
 * Hosts where the site reports analytics. Vercel previews and local dev point at
 * the production API and the same GA property, so without this check their visits
 * would be counted as real ones.
 */
export const LIVE_HOSTS = ["rhinonlabs.com", "www.rhinonlabs.com"];

export function isLiveSite(): boolean {
  return typeof window !== "undefined" && LIVE_HOSTS.includes(window.location.hostname);
}
