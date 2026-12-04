import { cookieTarget, getCookies } from "./cookies"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

interface RequestOptions extends RequestInit {
    token?: string
}

export async function apiGet<T>(endpoint: string, target: cookieTarget = 'client', options: RequestOptions = {}): Promise<T> {
    try {
        const token = await getCookies('akiyamaToken', target)
        const url = `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`

        const response = await fetch(url,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                    ...options.headers
                },
                ...options
            }
        )

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            throw new Error(errorData.message || `Request failed with status ${response.status}`)
        }
        return await response.json()
    } catch (error) {
        console.error(`GET ${endpoint} error:`, error)
        throw error
    }
}

export async function apiCreate<T>(endpoint: string, payload: any, target: cookieTarget = 'client', options: RequestOptions = {}) {
    try {
        const token = await getCookies('akiyamaToken', target)
        const url = `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`

        const response = await fetch(url,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? {Authorization: `Bearer ${token}`} : {}),
                    ...options.headers
                },
                body: JSON.stringify(payload),
                ...options
            }
        )

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}))
            const message = Array.isArray(errorData.message) ? errorData.message[0] : errorData.message
            throw new Error(message || `Request failed with status ${response.status}`)
        }
        return await response.json()
    } catch (error) {
        console.error(`GET ${endpoint} error:`, error)
        throw error
    }
}