// Same-origin check for state-changing POSTs.
// Compares only the Origin's host with the Host header. Behind a TLS-terminating
// reverse proxy the browser sends "https://..." while Node sees plain http, so
// comparing the scheme would reject every legitimate request unless TRUST_PROXY
// is set. CSRF tokens and SameSite=Strict cookies still apply on top of this.
export function isSameOrigin(req) {
  const origin = req.get('origin');
  const host = req.get('host');
  if (!origin || !host) return false;
  let url;
  try {
    url = new URL(origin);
  } catch {
    return false;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  return url.host.toLowerCase() === host.toLowerCase();
}
