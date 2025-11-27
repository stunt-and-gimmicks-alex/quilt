// src/lib/api/resources.ts

import { apiClient } from "@/lib/api/client"
import type { PocketBaseListResponse, PocketBaseRecord } from "@/types/pocketbase"
import type {
    Resource,
    ResourceSpec,
    LifecycleState,
    HealthStatus,
} from "@/types/resource"

// ------------------------------
// PocketBase "resources" record
// ------------------------------

interface PBResourceFields {
    spec: ResourceSpec
    lifecycle_state: LifecycleState
    health_status: HealthStatus
    primary_kind_id: string

    // Relation fields – stored as raw IDs / arrays for now
    parent?: string | null
    children?: string[]
    upstream?: string[]
    downstream?: string[]
}

type PBResourceRecord = PocketBaseRecord<PBResourceFields>

/**
 * Map a PocketBase "resources" record into our canonical Resource type.
 */
function mapPBResource(record: PBResourceRecord): Resource {
    const {
        id,
        created,
        updated,
        spec,
        lifecycle_state,
        health_status,
        primary_kind_id,
        parent,
        children,
        upstream,
        downstream,
    } = record as any

    return {
        id,
        created,
        updated,
        primary_kind_id,
        lifecycle_state,
        health_status,
        parent_id: parent ?? null,
        children_ids: children ?? [],
        upstream_ids: upstream ?? [],
        downstream_ids: downstream ?? [],
        spec,
    }
}

// ------------------------------
// Aggregation / facet types
// ------------------------------

export interface ResourceVendor {
    id: string // synthetic PB view row id
    vendor: string
    total_resources: number
}

export interface ResourcePrimaryKindAgg {
    id: string
    primary_kind: string
    total_resources: number
}

export interface ResourceLifecycleAgg {
    id: string
    lifecycle_state: string
    total_resources: number
}

export interface ResourceHealthAgg {
    id: string
    health_status: string
    total_resources: number
}

// ------------------------------
// Kinds collection
// ------------------------------

export interface KindRecord extends PocketBaseRecord {
    label: string
    description: string
    built_in: boolean
    extends?: string | null
    default_capabilities: string[]
    allowed_capabilities: string[]
    icon: string
    color: string
}

// ------------------------------
// Resource Creation API
// ------------------------------

export interface CreateResourceBody {
    spec: ResourceSpec
    lifecycle_state: LifecycleState
    health_status: HealthStatus
    primary_kind_id: string
    parent?: string | null
    // you can add upstream/downstream here later if needed
}

// ------------------------------
// Resources API
// ------------------------------

/**
 * List resources from PocketBase.
 * For now: simple list, no filters, first page.
 */
export async function listResources(): Promise<Resource[]> {
    const res = await apiClient.get<PocketBaseListResponse<PBResourceRecord>>(
        "/api/collections/resources/records?perPage=50&page=1",
    )

    return res.items.map(mapPBResource)
}

// ------------------------------
// Facet / aggregation APIs
// (backed by PocketBase view collections)
// ------------------------------

/**
 * Aggregation of resources by classification.type.vendor.
 * Backed by the `resource_vendors` view collection.
 */
export async function listResourceVendors(): Promise<ResourceVendor[]> {
    const res = await apiClient.get<PocketBaseListResponse<ResourceVendor>>(
        "/api/collections/resource_vendors/records?perPage=200&page=1",
    )

    return res.items
}

/**
 * Aggregation of resources by classification.primary_kind.
 * Backed by the `resource_primary_kinds` view collection.
 */
export async function listResourcePrimaryKinds(): Promise<ResourcePrimaryKindAgg[]> {
    const res = await apiClient.get<PocketBaseListResponse<ResourcePrimaryKindAgg>>(
        "/api/collections/resource_primary_kinds/records?perPage=200&page=1",
    )

    return res.items
}

/**
 * Aggregation of resources by lifecycle_state.
 * Backed by the `resource_lifecycle_states` view collection.
 */
export async function listResourceLifecycleAgg(): Promise<ResourceLifecycleAgg[]> {
    const res = await apiClient.get<PocketBaseListResponse<ResourceLifecycleAgg>>(
        "/api/collections/resource_lifecycle_states/records?perPage=50&page=1",
    )

    return res.items
}

/**
 * Aggregation of resources by health_status.
 * Backed by the `resource_health_statuses` view collection.
 */
export async function listResourceHealthAgg(): Promise<ResourceHealthAgg[]> {
    const res = await apiClient.get<PocketBaseListResponse<ResourceHealthAgg>>(
        "/api/collections/resource_health_statuses/records?perPage=50&page=1",
    )

    return res.items
}

// ------------------------------
// Kinds API
// ------------------------------

/**
 * List all kinds (from the `kinds` collection) for use in UIs, type pickers, etc.
 */
export async function listKinds(): Promise<KindRecord[]> {
    const res = await apiClient.get<PocketBaseListResponse<KindRecord>>(
        "/api/collections/kinds/records?perPage=200&page=1&sort=label",
    )

    return res.items
}
export async function createResource(spec: ResourceSpec): Promise<Resource> {
    const body: CreateResourceBody = {
        spec,
        lifecycle_state: spec.lifecycle?.state ?? "discovered",
        health_status: "unknown",
        primary_kind_id: spec.classification.primary_kind,
    }

    const record = await apiClient.post<PBResourceRecord>(
        "/api/collections/resources/records",
        body,
    )

    return mapPBResource(record)
}
