import { apiCreate, apiGet } from "./api"
import { getCookies, removeCookies, setCookies } from "./cookies"

export interface SignInDto {
    email: string,
    password: string
}

export interface User {
    id: number
    name: string
    email: string
    phone_number: string
    address: string
    city: string
    postal_code: string
    role: string
}

export interface AuthData extends User {
    token: string
}

export interface ApiResponse<T> {
    status: number
    message: string
    data: T
}

export async function login(credentials: SignInDto) {
    const response = await apiCreate<ApiResponse<AuthData>>('/auth/login', credentials, 'client')
    const token = response?.data?.token

    if (token) {
        await setCookies('akiyamaToken', token, 'client')
    }

    return response
}

export async function getMe(): Promise<User | null> {
    const hasToken = await isAuthed()
    if (!hasToken) return null

    const response = await apiGet<ApiResponse<User>>('/user/me', 'client')
    return response.data
}

export async function logout(): Promise<void> {
    await removeCookies('akiyamaToken', 'client')
    window.location.href = '/login'
}

export async function isAuthed(): Promise<boolean> {
    const token = await getCookies('akiyamaToken', 'client')
    return Boolean(token)
}