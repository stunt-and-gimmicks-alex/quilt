// src/types/resource.ts

export type LifecycleState = "discovered" | "active" | "draining" | "retired"
export type HealthStatus = "healthy" | "warning" | "critical" | "unknown"

export interface ResourceIdentity {
    id: string | null
    name: string
    slug: string
    hostname: string | null
    fqdn: string | null
}

export interface ResourceTypeInfo {
    vendor: string | null
    model: string | null
    platform: string | null
    version: string | null
}

export interface ResourceClassification {
    primary_kind: string
    labels: string[]
    role: string | null
    type: ResourceTypeInfo
}

export interface ResourceAddressingEndpoint {
    id: string
    protocol: string
    address: string
    purpose: string
    preferred?: boolean
}

export interface ResourceAddressingLocationGeo {
    lat?: number
    lon?: number
}

export interface ResourceAddressingLocation {
    site?: string | null
    room?: string | null
    rack?: string | null
    position?: string | null
    geo?: ResourceAddressingLocationGeo
}

export interface ResourceAddressing {
    location?: ResourceAddressingLocation
    endpoints: ResourceAddressingEndpoint[]
}

export interface ResourceLifecycle {
    state: LifecycleState
    added_at?: string | null
    activated_at?: string | null
    notes?: string | null
}

export interface ResourceInterface {
    name: string
    mac?: string | null
    speed?: string | null
    enabled?: boolean
    admin_state?: "up" | "down" | "unknown"
    oper_state?: "up" | "down" | "unknown"
}

export interface ResourceNetworking {
    addresses?: string[]
    vlans?: number[]
    interfaces: ResourceInterface[]
}

export interface ResourceRelationsSpec {
    parent_id?: string | null
    children_ids?: string[]
    upstream_ids?: string[]
    downstream_ids?: string[]
}

export interface ResourceMetadata {
    environment?: string | null
    tags?: string[]
    notes?: string | null
    source?: string | null
}

export interface ResourceSpec {
    identity: ResourceIdentity
    ownership?: {
        owner_org?: string | null
        owner_user?: string | null
        user_whitelist?: string[]
    }
    classification: ResourceClassification
    addressing?: ResourceAddressing
    lifecycle: ResourceLifecycle
    networking?: ResourceNetworking
    relations?: ResourceRelationsSpec
    metadata?: ResourceMetadata
}

// What the frontend actually wants to work with:
export interface Resource {
    id: string
    created: string
    updated: string

    primary_kind_id: string
    lifecycle_state: LifecycleState
    health_status: HealthStatus

    // For now, expose relations as raw IDs.
    parent_id?: string | null
    children_ids?: string[]
    upstream_ids?: string[]
    downstream_ids?: string[]

    spec: ResourceSpec
}
