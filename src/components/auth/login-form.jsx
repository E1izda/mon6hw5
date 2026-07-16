import { useState } from 'react'
import { useLogin } from '../../store/auth-store'

export const LoginForm = () => {
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')

    const { mutate, isPending } = useLogin()

    const handleSubmit = (event) => {
        event.preventDefault()
        mutate({ loginOrEmail: login, password })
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
                type="password"
                placeholder="******"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" disabled={isPending}>
                {isPending ? 'Вход...' : 'Login'}
            </button>
        </form>
    )
}
