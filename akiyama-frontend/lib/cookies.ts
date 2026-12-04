import Cookies from "js-cookie"

export type cookieTarget = 'client' | 'server'

export const getCookies = async (key: string, target: cookieTarget = 'client') => {
    if (target === 'server') {
        const { cookies } = await import('next/headers')
        const cookieStore = await cookies()
        return cookieStore.get(key)?.value || ''
    }
    return Cookies.get(key) || ''
}

export const setCookies = async (key: string, value: string, target: cookieTarget = 'client') => {
    if (target === 'server') {
        const { cookies } = await import('next/headers')
        const cookieStore = await cookies()
        cookieStore.set(key, value, {path: '/'})
        return
    }
    Cookies.set(key, value, {path: '/'})
}

export const removeCookies = async (key: string, target: cookieTarget = 'client') => {
    if (target === 'server') {
        const {cookies} = await import('next/headers')
        const cookieStore = await cookies()
        cookieStore.delete(key)
        return
    }
    Cookies.remove(key, {path: '/'})
}