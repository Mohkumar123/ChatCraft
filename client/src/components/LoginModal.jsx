import React, { useState } from 'react'
import { AnimatePresence, motion } from "motion/react"
import { signInWithPopup } from 'firebase/auth'
import {
    auth,
    provider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    sendPasswordResetEmail,
} from '../firebase'
import axios from "axios"
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

function LoginModal({ open, onClose }) {
    const dispatch = useDispatch()
    const [isSignUp, setIsSignUp] = useState(false)
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [info, setInfo] = useState("")

    const syncUserWithBackend = async ({ displayName, userEmail, photoURL }) => {
        const safeName = displayName?.trim() || userEmail.split("@")[0]
        const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(safeName)}&background=6366f1&color=fff`

        const { data } = await axios.post(
            `${serverUrl}/api/auth/google`,
            {
                name: safeName,
                email: userEmail,
                avatar: photoURL || fallbackAvatar,
            },
            { withCredentials: true }
        )
        dispatch(setUserData(data))
        onClose()
    }

    const handleGoogleAuth = async () => {
        setError("")
        setInfo("")
        setLoading(true)
        try {
            const result = await signInWithPopup(auth, provider)
            await syncUserWithBackend({
                displayName: result.user.displayName,
                userEmail: result.user.email,
                photoURL: result.user.photoURL,
            })
        } catch (err) {
            console.log(err)
            setError(err?.response?.data?.message || "Google sign-in failed. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    const handleEmailAuth = async (e) => {
        e.preventDefault()
        setError("")
        setInfo("")
        setLoading(true)

        try {
            let firebaseUser
            if (isSignUp) {
                if (!name.trim()) {
                    setError("Please enter your full name.")
                    setLoading(false)
                    return
                }
                const cred = await createUserWithEmailAndPassword(auth, email.trim(), password)
                await updateProfile(cred.user, { displayName: name.trim() })
                firebaseUser = cred.user
            } else {
                const cred = await signInWithEmailAndPassword(auth, email.trim(), password)
                firebaseUser = cred.user
            }

            await syncUserWithBackend({
                displayName: firebaseUser.displayName || name.trim(),
                userEmail: firebaseUser.email,
                photoURL: firebaseUser.photoURL,
            })
        } catch (err) {
            const code = err?.code || ""
            if (code === "auth/email-already-in-use") {
             setError("This email is already registered (or linked to Google). Try Sign In or Continue with Google.")   
            } else if (
                code === "auth/invalid-credential" ||
                code === "auth/wrong-password" ||
                code === "auth/user-not-found"
            ) {
                setError("Invalid email or password.")
            } else if (code === "auth/weak-password") {
                setError("Password must be at least 6 characters.")
            } else if (code === "auth/invalid-email") {
                setError("Please enter a valid email address.")
            } else {
                setError(err?.response?.data?.message || "Authentication failed. Please try again.")
            }
        } finally {
            setLoading(false)
        }
    }

    const handleForgotPassword = async () => {
        setError("")
        setInfo("")
        if (!email.trim()) {
            setError("Enter your email address first to receive a password reset link.")
            return
        }
        try {
            await sendPasswordResetEmail(auth, email.trim())
            setInfo("Password reset email sent! Check your inbox.")
        } catch {
            setError("Could not send reset email. Verify your email address.")
        }
    }

    const switchMode = () => {
        setIsSignUp((prev) => !prev)
        setError("")
        setInfo("")
    }

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 backdrop-blur-xl px-4 overflow-y-auto py-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.88, opacity: 0, y: 60 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 40 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="relative w-full max-w-md p-[1px] rounded-3xl bg-gradient-to-br from-purple-500/40 via-blue-500/30 to-transparent"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className='relative rounded-3xl bg-[#0b0b0b] border border-white/10 shadow-[0_30px_120px_rgba(0,0,0,0.8)] overflow-hidden'>
                            <motion.div
                                animate={{ opacity: [0.25, 0.4, 0.25] }}
                                transition={{ duration: 6, repeat: Infinity }}
                                className="absolute -top-32 -left-32 w-80 h-80 bg-purple-500/30 blur-[140px]"
                            />
                            <motion.div
                                animate={{ opacity: [0.2, 0.35, 0.2] }}
                                transition={{ duration: 6, repeat: Infinity, delay: 2 }}
                                className="absolute -bottom-32 -right-32 w-80 h-80 bg-blue-500/25 blur-[140px]"
                            />

                            <button
                                className='absolute top-5 right-5 z-20 text-zinc-400 hover:text-white transition text-lg cursor-pointer'
                                onClick={onClose}
                            >
                                ✕
                            </button>

                            <div className='relative px-8 pt-12 pb-9 text-center'>
                                <h1 className='inline-block mb-4 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300'>
                                    AI-powered website builder
                                </h1>
                                <h2 className='text-3xl font-semibold leading-tight mb-2 space-x-2'>
                                    <span>{isSignUp ? "Join" : "Welcome to"}</span>
                                    <span className='bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent'>
                                        ChatCraft.ai
                                    </span>
                                </h2>
                                <p className='text-xs text-zinc-400 mb-6'>
                                    {isSignUp
                                        ? "Create an account to start building AI websites"
                                        : "Sign in to access your projects and credits"}
                                </p>

                                {/* Email / Password Form */}
                                <form onSubmit={handleEmailAuth} className='space-y-3 text-left'>
                                    {isSignUp && (
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-400/60 transition"
                                            required
                                        />
                                    )}

                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-400/60 transition"
                                        required
                                    />

                                    <input
                                        type="password"
                                        placeholder="Password (min. 6 characters)"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-400/60 transition"
                                        required
                                        minLength={6}
                                    />

                                    {!isSignUp && (
                                        <div className='flex justify-end'>
                                            <button
                                                type="button"
                                                onClick={handleForgotPassword}
                                                className='text-xs text-zinc-400 hover:text-purple-400 transition cursor-pointer'
                                            >
                                                Forgot password?
                                            </button>
                                        </div>
                                    )}

                                    {error && (
                                        <p className='text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2'>
                                            {error}
                                        </p>
                                    )}

                                    {info && (
                                        <p className='text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2'>
                                            {info}
                                        </p>
                                    )}

                                    <motion.button
                                        type="submit"
                                        disabled={loading}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full h-11 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold shadow-lg hover:opacity-95 transition disabled:opacity-50 cursor-pointer"
                                    >
                                        {loading
                                            ? "Please wait..."
                                            : isSignUp
                                            ? "Create Account"
                                            : "Sign In"}
                                    </motion.button>
                                </form>

                                {/* Divider */}
                                <div className='flex items-center gap-4 my-5'>
                                    <div className='h-px flex-1 bg-white/10' />
                                    <span className='text-xs text-zinc-500 tracking-wide'>OR</span>
                                    <div className='h-px flex-1 bg-white/10' />
                                </div>

                                {/* Google Button */}
                                <motion.button
                                    type="button"
                                    disabled={loading}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleGoogleAuth}
                                    className="group relative w-full h-11 rounded-xl bg-white text-black text-sm font-semibold shadow-xl overflow-hidden disabled:opacity-50 cursor-pointer"
                                >
                                    <div className='relative flex items-center justify-center gap-3'>
                                        <img
                                            src="https://www.svgrepo.com/show/303108/google-icon-logo.svg"
                                            alt=""
                                            className='h-4 w-4'
                                        />
                                        Continue with Google
                                    </div>
                                </motion.button>

                                {/* Toggle Sign In / Sign Up */}
                                <p className='mt-5 text-xs text-zinc-400'>
                                    {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                                    <button
                                        type="button"
                                        onClick={switchMode}
                                        className='text-purple-400 hover:text-purple-300 font-medium underline cursor-pointer'
                                    >
                                        {isSignUp ? "Sign In" : "Sign Up"}
                                    </button>
                                </p>

                                <p className='mt-4 text-[11px] text-zinc-500 leading-relaxed'>
                                    By continuing, you agree to our{" "}
                                    <span className="underline cursor-pointer hover:text-zinc-300">
                                        Terms of Service
                                    </span>{" "}
                                    and{" "}
                                    <span className="underline cursor-pointer hover:text-zinc-300">
                                        Privacy Policy
                                    </span>.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default LoginModal