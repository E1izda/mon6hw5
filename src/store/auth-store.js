import { useMutation } from "@tanstack/react-query"
import { $mainApi } from "../api/axios"
import { toast } from 'sonner'

const useRegister = () => {
    const { mutate, isPending } = useMutation({
        mutationFn: async (userData) => {
            const response = await $mainApi.post('/auth/sign-up', userData)
            return response.data
        },
        onSuccess: () => {
            toast.success('Регистрация прошла успешно')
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
    const { mutate, isPending } = useMutation({
        mutationFn: async (userData) => {
            const response = await $mainApi.post('/auth/sign-in', userData)
            return response.data
        },
        onSuccess: (data) => {
            if (data?.accessToken) {
                localStorage.setItem('token', data.accessToken)
            }
            toast.success('Вход выполнен')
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
