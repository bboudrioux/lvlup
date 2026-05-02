import { auth } from '@/lib/auth';

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isAuth = !!req.auth;
  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register');
  const isProtected = pathname.startsWith('/journal') ||
    pathname.startsWith('/templates') ||
    pathname.startsWith('/training') ||
    pathname.startsWith('/feedback') ||
    pathname.startsWith('/user') ||
    pathname.startsWith('/recap');

  if (isProtected && !isAuth) {
    return Response.redirect(new URL('/login', req.url));
  }
  if (isAuthPage && isAuth) {
    return Response.redirect(new URL('/journal', req.url));
  }
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
