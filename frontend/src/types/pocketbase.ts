// src/types/pocketbase.ts

export interface PocketBaseListResponse<T> {
    page: number
    perPage: number
    totalItems: number
    totalPages: number
    items: T[]
}

// Minimal PB record shape for our collections
export interface PocketBaseRecord<TFields = any> {
    id: string
    collectionId: string
    collectionName: string
    created: string
    updated: string
    // All collection-specific fields:
    [key: string]: any
}
