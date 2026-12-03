import { afterEach, describe, expect, it, vi } from "vitest"
import { getLiveProducts, invalidateLiveProductsCache } from "@/lib/products-db"
import { isSupabaseReachable } from "@/lib/supabase-server"

describe("Supabase fallback and reachability resilience", () => {
  const originalUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const originalAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  afterEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = originalUrl
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalAnon
    vi.restoreAllMocks()
    invalidateLiveProductsCache()
  })

  it("reports unconfigured Supabase without throwing", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL
    const status = await isSupabaseReachable(true)
    expect(status.configured).toBe(false)
    expect(status.reachable).toBe(false)
  })

  it("detects unreachable Supabase health endpoint gracefully", async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://unreachable-test-ref.supabase.co"
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-anon-key"
    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("ENOTFOUND"))

    const status = await isSupabaseReachable(true)
    expect(status.configured).toBe(true)
    expect(status.reachable).toBe(false)
    expect(status.reason).toContain("ENOTFOUND")
  })

  it("falls back rapidly to bundled catalog without hanging", async () => {
    const start = Date.now()
    const result = await getLiveProducts()
    const elapsed = Date.now() - start

    expect(result.source).toBe("bundled")
    expect(result.items.length).toBeGreaterThan(0)
    expect(elapsed).toBeLessThan(2000)
  })
})
