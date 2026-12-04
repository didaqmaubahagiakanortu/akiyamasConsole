"use client"

import { isAuthed, logout as authLogout, User, getMe } from "@/lib/auth"
import { createContext, useContext, useEffect, useState } from "react"

interface AuthContextType {
    authenticated: boolean
    user: User | null
    setAuthenticated: (val: boolean) => void
    refreshUser: () => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
    authenticated: false,
    user: null,
    setAuthenticated: () => { },
    refreshUser: async () => { },
    logout: async () => { }
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [authenticated, setAuthenticated] = useState<boolean>(false)
    const [user, setUser] = useState<User | null>(null)

    const refreshUser = async () => {
        try {
            const authed = await isAuthed()
            setAuthenticated(authed)

            if (authed) {
                const me = await getMe()
                setUser(me)
            } else {
                setUser(null)
            }
        } catch {
            setAuthenticated(false)
            setUser(null)
        }
    }

    useEffect(() => {
        refreshUser()
    }, [])

    const logout = async () => {
        await authLogout()
        setAuthenticated(false)
    }

    return (
        <AuthContext.Provider value={{ authenticated, user, setAuthenticated, refreshUser, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)