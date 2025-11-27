// src/lib/api/client.ts

export interface RequestOptions {
    method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE"
    headers?: Record<string, string>
    body?: unknown
    signal?: AbortSignal
}

export interface ApiClient {
    get<T>(path: string, options?: Omit<RequestOptions, "method" | "body">): Promise<T>
    post<T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method">): Promise<T>
    patch<T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method">): Promise<T>
    delete<T>(path: string, options?: Omit<RequestOptions, "method" | "body">): Promise<T>
}

const defaultBaseUrl = import.meta.env.VITE_API_BASE_URL

if (!defaultBaseUrl) {
    // You can change this to console.warn if you prefer
    console.error("VITE_API_BASE_URL is not defined. Backend calls will fail.")
}

function buildUrl(baseUrl: string, path: string): string {
    // Ensure we don't end up with double slashes
    const trimmedBase = baseUrl.replace(/\/+$/, "")
    const trimmedPath = path.replace(/^\/+/, "")
    return `${trimmedBase}/${trimmedPath}`
}

export function createApiClient(baseUrl: string = defaultBaseUrl): ApiClient {
    async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
        if (!baseUrl) {
            throw new Error("API base URL is not configured")
        }

        const url = buildUrl(baseUrl, path)

        const { method = "GET", headers = {}, body, signal } = opts

        const init: RequestInit = {
            method,
            headers: {
                "Content-Type": body ? "application/json" : "application/json",
                ...headers,
            },
            signal,
        }

        if (body !== undefined) {
            init.body = typeof body === "string" ? body : JSON.stringify(body)
        }

        const res = await fetch(url, init)

        if (!res.ok) {
            // Try to parse error body, but don't require it
            let errorBody: unknown
            try {
                errorBody = await res.json()
            } catch {
                errorBody = await res.text()
            }

            const error = new Error(`Request failed with status ${res.status}`)
            ;(error as any).status = res.status
            ;(error as any).body = errorBody
            throw error
        }

        // No content
        if (res.status === 204) {
            return undefined as T
        }

        return (await res.json()) as T
    }

    return {
        get: (path, options) =>
            request(path, {
                ...options,
                method: "GET",
            }),
        post: (path, body, options) =>
            request(path, {
                ...options,
                method: "POST",
                body,
            }),
        patch: (path, body, options) =>
            request(path, {
                ...options,
                method: "PATCH",
                body,
            }),
        delete: (path, options) =>
            request(path, {
                ...options,
                method: "DELETE",
            }),
    }
}

// A singleton instance you can use across the app
export const apiClient = createApiClient()
