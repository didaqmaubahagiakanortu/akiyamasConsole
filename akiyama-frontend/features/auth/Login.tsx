'use client'

import { useEffect, useState } from "react"
import { EyeIcon } from '@solar-icons/react/bold/eye'
import { EyeClosedIcon } from '@solar-icons/react/bold/eye-closed'
import { Button } from "@/components/ui/Button"
import { login } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"

export default function LoginView() {
    const router = useRouter()
    const { authenticated, refreshUser } = useAuth()

    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [showPass, setShowPass] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            setLoading(true)
            setError(null)
            await login({ email, password })
            await refreshUser()
            router.push('/')
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message)
            } else {
                setError('Something went wrong')
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (authenticated) {
            router.replace('/')
        }
    }, [authenticated, router])

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-pink-300 font-sans text-pink-300 pt-14">
            <main className="bg-white p-5 rounded-xl text-center w-full max-w-md">
                <h1 className="tracking-wide text-4xl font-semibold pb-3">Welcome back!</h1>
                <p className="pb-10">Sign in to your account</p>
                <form onSubmit={handleSubmit} className="flex flex-col text-start gap-7">
                    <div className="flex flex-col gap-1">
                        <label className="tracking-wide text-lg">Email</label>
                        <input type="email" placeholder='amia@sekai.jp' onChange={(e) => setEmail(e.target.value)} className="w-full bg-pink-100 rounded-lg text-xl text-pink-300 p-2 focus:outline-none focus:border-2 focus:border-pink-300" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="tracking-wide text-lg">Password</label>
                        <div className="flex items-center relative">
                            <input type={showPass ? 'text' : 'password'} placeholder={showPass ? 'CuteKawaiiAngel' : '•••••••••••••••'} onChange={(e) => setPassword(e.target.value)} className="w-full bg-pink-100 rounded-lg text-xl text-pink-300 p-2 focus:outline-none focus:border-2 focus:border-pink-300" />
                            <button type='button' onClick={() => setShowPass((prev) => !prev)} className="absolute right-3 hover:cursor-pointer">{showPass ? <EyeIcon size={26} /> : <EyeClosedIcon size={26} />}</button>
                        </div>
                    </div>
                    {error &&
                        <div className="text-red-300">
                            {error}
                        </div>
                    }
                    <Button type='submit' buttonColor={loading ? 'bg-pink-100' : 'bg-pink-300'} textColor="text-white" disabled={loading} className="text-xl tracking-wider font-semibold">{loading ? 'Signing in...' : 'Login'}</Button>
                </form>
            </main>
        </div>
    )
}