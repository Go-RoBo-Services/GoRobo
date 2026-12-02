import { NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"
import { rejectDisallowedOrigin } from "@/lib/cors"

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  // 1. Enforce strict CORS origin allowlist early for cross-origin /api/* calls
  if (pathname.startsWith("/api/")) {
    const blocked = rejectDisallowedOrigin(req)
    if (blocked) return blocked
  }

  let res = NextResponse.next({ request: req })

  // 2. Refresh @supabase/ssr session cookies securely across app navigation
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (supabaseUrl && supabaseAnonKey && !pathname.startsWith("/_next/")) {
    const isProd = process.env.NODE_ENV === "production"
    try {
      const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
        cookies: {
          getAll() {
            return req.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => req.cookies.set(name, value))
            res = NextResponse.next({ request: req })
            cookiesToSet.forEach(({ name, value, options }) =>
              res.cookies.set(name, value, {
                ...options,
                httpOnly: true,
                sameSite: "lax",
                secure: isProd,
                path: options?.path || "/",
              })
            )
          },
        },
      })

      await supabase.auth.getUser()
    } catch {
      // Allow public pages to render even if Supabase is transiently unreachable
    }
  }

  // 3. Anti-scraping & sensitive route indexing protection
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/")) {
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive")
    res.headers.set("Cache-Control", "no-store, max-age=0")
  }

  res.headers.set("X-Content-Type-Options", "nosniff")
  res.headers.set("X-Frame-Options", "DENY")
  return res
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
}
