import { useState } from 'react'
import { useRegister } from '../../store/auth-store'

export const RegisterForm = () => {
    const [login, setLogin] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const { mutate, isPending } = useRegister()

    const handleSubmit = (event) => {
        event.preventDefault()
        mutate({ login, email, password })
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Login"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="******"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" disabled={isPending}>
                {isPending ? 'Регистрация...' : 'Register'}
            </button>
            <p>Нет аккаунта? <a href="/register">Зарегистрироваться</a></p>
        </form>
    )
}