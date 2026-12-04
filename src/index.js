export default {
  async fetch(request, env) {
    const retiredBengaluruPath = /^\/old-silk-saree-buyers-in-(?:bangalore|whitefield|marathahalli|koramangala|hsr-layout|jp-nagar|indiranagar|yelahanka|chickpet)\/?$/i;
    const retiredOutOfAreaPath = /^\/old-silk-saree-buyers-in-(?:mysore|chennai)\/?$/i;
    const url = new URL(request.url);
    if (retiredBengaluruPath.test(url.pathname)) return new Response(null, { status: 301, headers: { "Location": "/sell-old-silk-sarees/", "Cache-Control": "public, max-age=86400" } });
    if (retiredOutOfAreaPath.test(url.pathname)) return new Response("This service-area page has been retired. VZARI currently serves Bengaluru.", { status: 410, headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "public, max-age=86400" } });
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Strict-Transport-Security", "max-age=31536000");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    headers.set("X-Frame-Options", "DENY");
    headers.set("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https://images.unsplash.com; connect-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests");
    if (new URL(request.url).pathname === "/") headers.set("Cache-Control", "no-cache");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
};
