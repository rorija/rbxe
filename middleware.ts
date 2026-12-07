import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const BLOCKED_UA = /python-requests|curl|wget|scrapy|Go-http|httpx|aiohttp|libwww|java\/|bot|crawler|spider/i;

export function middleware(request: NextRequest) {
  const ua = request.headers.get('user-agent') || '';
  const lang = request.headers.get('accept-language');
  const accept = request.headers.get('accept') || '';

  if (BLOCKED_UA.test(ua)) {
    return new NextResponse(null, { status: 403 });
  }

  if (!lang) {
    return new NextResponse(null, { status: 403 });
  }

  if (!accept.includes('text/html') && !accept.includes('*/*')) {
    return new NextResponse(null, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
