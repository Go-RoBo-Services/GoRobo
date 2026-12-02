// Client-safe order domain types, status constants, note formatters, and local cache helpers.
// ZERO Supabase admin keys or server filesystem imports belong in this module.

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"

export type OrderItem = {
  itemId: string
  name?: string
  quantity: number
  price?: number
}

export type Order = {
  id: string
  created_at: string
  customer_name: string
  phone: string
  delivery_mode: "normal" | "buzz" | "bolt"
  items: OrderItem[]
  subtotal: number
  status: OrderStatus
  tracking_number: string | null
  carrier: string | null
  notes: string | null
  maps_url: string | null
  user_id?: string | null
  customer_email?: string | null
  doorstep_address?: string | null
  invoice_number?: string | null
  invoice_generated_at?: string | null
  delivered_at?: string | null
  invoice_url?: string | null
  carrier_tracking_url?: string | null
  is_historical?: boolean
  payment_status?: "pending" | "paid" | "failed" | "refunded" | null
}

export const HISTORICAL_PROFIT_INR = 20000
export const HISTORICAL_CUTOFF_ISO = "2026-11-08T14:35:00.000Z"

export function isHistoricalOrder(order: Order): boolean {
  if (typeof order.is_historical === "boolean") {
    return order.is_historical
  }
  const date = new Date(order.created_at).getTime()
  return !isNaN(date) && date < new Date(HISTORICAL_CUTOFF_ISO).getTime()
}

export type CreateOrderInput = {
  customer_name: string
  phone: string
  delivery_mode?: "normal" | "buzz" | "bolt"
  items: OrderItem[]
  subtotal: number
  maps_url?: string
  user_id?: string | null
  customer_email?: string | null
  doorstep_address?: string | null
  carrier_tracking_url?: string | null
  notes?: string | null
  status?: OrderStatus
  payment_status?: "pending" | "paid" | "failed" | "refunded"
}

export interface OrderNotesPayload {
  userId?: string | null
  customerEmail?: string | null
  doorstepAddress?: string | null
  carrierTrackingUrl?: string | null
  customNote?: string | null
  source?: string
  [key: string]: unknown
}

export function parseOrderNotes(notes: string | null | undefined): {
  user_id: string | null
  customer_email: string | null
  doorstep_address: string | null
  carrier_tracking_url: string | null
  display_notes: string | null
} {
  if (!notes) {
    return {
      user_id: null,
      customer_email: null,
      doorstep_address: null,
      carrier_tracking_url: null,
      display_notes: null,
    }
  }

  try {
    const trimmed = notes.trim()
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      const parsed = JSON.parse(trimmed) as OrderNotesPayload
      return {
        user_id: parsed.userId || null,
        customer_email: parsed.customerEmail || null,
        doorstep_address: parsed.doorstepAddress || null,
        carrier_tracking_url: parsed.carrierTrackingUrl || null,
        display_notes: parsed.customNote || null,
      }
    }
  } catch {
    // plain text note
  }

  return {
    user_id: null,
    customer_email: null,
    doorstep_address: null,
    carrier_tracking_url: null,
    display_notes: notes,
  }
}

export function formatOrderNotes(input: {
  userId?: string | null
  customerEmail?: string | null
  doorstepAddress?: string | null
  carrierTrackingUrl?: string | null
  notes?: string | null
}): string {
  const payload: OrderNotesPayload = {
    userId: input.userId || null,
    customerEmail: input.customerEmail || null,
    doorstepAddress: input.doorstepAddress || null,
    carrierTrackingUrl: input.carrierTrackingUrl || null,
    customNote: input.notes || null,
  }
  return JSON.stringify(payload)
}

const LOCAL_STORAGE_KEY = "gorobo_orders_store_v1"

export function getLocalOrders(): Order[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Order[]
  } catch (err) {
    console.error("[orders-local] Failed to read local orders:", err)
  }
  return []
}

export function saveLocalOrders(orders: Order[]): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders))
  } catch (err) {
    console.error("[orders-local] Failed to save local orders:", err)
  }
}

export function saveSingleLocalOrder(order: Order): void {
  const existing = getLocalOrders()
  const idx = existing.findIndex((o) => o.id === order.id)
  if (idx >= 0) {
    existing[idx] = { ...existing[idx], ...order }
  } else {
    existing.unshift(order)
  }
  saveLocalOrders(existing)
}

export const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  shipped: "Shipped",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
}

export const STATUS_ORDER: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "out_for_delivery",
  "delivered",
]
