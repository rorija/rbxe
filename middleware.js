export const config = {
  matcher: '/((?!favicon.ico).*)',
};

export default function middleware(request) {
  const ua = request.headers.get('user-agent') || '';
  const lang = request.headers.get('accept-language');
  const accept = request.headers.get('accept') || '';

  const BOT_UA = /python-requests|curl|wget|scrapy|Go-http|httpx|aiohttp|libwww|java\/|bot|crawler|spider/i;

  if (BOT_UA.test(ua) || !lang || (!accept.includes('text/html') && !accept.includes('*/*'))) {
    return new Response('Forbidden', { status: 403 });
  }
}
