// src/lib/api/pocketbase.ts

import { apiClient } from "./client"

export interface PocketBaseHealth {
    // This is approximate; PB doesn't have a strict /health schema, so
    // you can use /api/collections as a proxy "is alive" signal.
    ok: boolean
}

/**
 * Simple "handshake" with the backend.
 * For now, we just check that we can list collections.
 */
export async function checkBackend(): Promise<PocketBaseHealth> {
    // PocketBase: GET /api/collections returns list of collections
    await apiClient.get("/api/collections")
    return { ok: true }
}
