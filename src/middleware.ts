import { auth } from "@/auth"
import createMiddleware from 'next-intl/middleware'
import { locales } from './i18n'

const intlMiddleware = createMiddleware({
  locales: locales,
  defaultLocale: 'az'
})

export default auth((req) => {
  const isAdmingPage = req.nextUrl.pathname.includes('/admin')
  const isLoggedIn = !!req.auth

  // Eğer admin sayfasına girmeye çalışıyor ve giriş yapmamışsa
  if (isAdmingPage && !isLoggedIn) {
    return Response.redirect(new URL('/login', req.nextUrl))
  }

  return intlMiddleware(req)
})

export const config = {
  matcher: ['/', '/(az|ru|en)/:path*', '/admin/:path*', '/login']
}