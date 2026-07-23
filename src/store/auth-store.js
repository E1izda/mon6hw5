import { useMutation } from "@tanstack/react-query"
import { useNavigate } from 'react-router-dom'
import { $mainApi } from "../api/axios"
import { toast } from 'sonner'
import { useAuth } from "../hooks/use-auth"

const useRegister = () => {
    const navigate = useNavigate()

    const { mutate, isPending } = useMutation({
        mutationFn: async (userData) => {
            const response = await $mainApi.post('/auth/sign-up', userData)
            return response.data
        },
        onSuccess: () => {
            toast.success('Регистрация прошла успешно')
            navigate('/login')
        },
        onError: () => {
            toast.error('Ошибка при регистрации')
        }
    })

    return {
        mutate,
        isPending,
    }
}

const useLogin = () => {
    const navigate = useNavigate()
    const setAuth = useAuth((state) => state.setAuth)

    const { mutate, isPending } = useMutation({
        mutationFn: async (userData) => {
            const response = await $mainApi.post('/auth/sign-in', userData)
            return response.data
        },
        onSuccess: (data) => {
            if (data?.accessToken) {
                localStorage.setItem('token', data.accessToken)
                setAuth(true)
            }
            toast.success('Вход выполнен')
            navigate('/')
        },
        onError: () => {
            toast.error('Ошибка при входе')
        }
    })

    return {
        mutate,
        isPending,
    }
}

export { useRegister, useLogin }
