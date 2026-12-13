import { useState } from 'react'
import { supabase } from '../lib/supabase'

function LoginPage() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    async function handleLogin(event) {

        event.preventDefault()

        setLoading(true)
        setError("")

        try {
            const { error } = await supabase.auth
                .signInWithPassword({
                    email: email,
                    password: password
                })

            if (error) throw error

        } catch (error) {
            setError(error.message)

        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="login-page">
            <form className="login-form" onSubmit={handleLogin}>

                <h1>후루룩짭짭맛좋은Home log</h1>

                <p>나만의 맛집 기록장</p>

                <label htmlFor="email">이메일</label>

                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label htmlFor="password">비밀번호</label>

                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />

                {error && <p className="login-error">{error}</p>}

                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading}
                >
                    {loading ? "로그인 중..." : "로그인"}
                </button>

            </form>
        </main>
    )
}

export default LoginPage