import { describe, expect, it } from "vitest"
import {
  DEFAULT_HARDWARE_PLAYER_MODE,
  HARDWARE_SAMPLES,
  INITIAL_HARDWARE_HUD_STATUS,
} from "@/lib/hardware-perception"

describe("Live Hardware AI defaults", () => {
  it("defaults to camera mode instead of instant samples", () => {
    expect(DEFAULT_HARDWARE_PLAYER_MODE).toBe("camera")
    expect(INITIAL_HARDWARE_HUD_STATUS).toBe("CAMERA STANDBY")
  })

  it("defines unique instant hardware samples with local product artwork", () => {
    const ids = new Set(HARDWARE_SAMPLES.map((s) => s.id))
    expect(ids.size).toBe(HARDWARE_SAMPLES.length)
    expect(HARDWARE_SAMPLES.length).toBeGreaterThan(0)
    for (const sample of HARDWARE_SAMPLES) {
      expect(sample.image.startsWith("/images/products/")).toBe(true)
    }
  })

  it("allows same-origin camera, microphone, and geolocation in Permissions-Policy", async () => {
    const mod = await import("../next.config.mjs")
    const config = mod.default
    const headerRules = await config.headers()
    const rootRule = headerRules.find((r: { source: string }) => r.source === "/:path*")
    const policyHeader = rootRule?.headers?.find(
      (h: { key: string; value: string }) => h.key === "Permissions-Policy"
    )
    expect(policyHeader?.value).toContain("camera=(self)")
    expect(policyHeader?.value).toContain("microphone=(self)")
    expect(policyHeader?.value).toContain("geolocation=(self)")
  })
})
