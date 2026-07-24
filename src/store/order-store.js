import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { $authApi } from '../api/axios'


export const useCreateOrder = () => {
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    const { mutate, isPending } = useMutation({
        mutationFn: async ({ items, deliveryAddress, comment }) => {
            const body = {
                items,
                deliveryAddress,
                ...(comment ? { comment } : {}),
            }
            const resp = await $authApi.post('/orders', body)
            return resp.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
            queryClient.invalidateQueries({ queryKey: ['orders'] })
            toast.success('Заказ успешно оформлен')
            navigate('/orders')
        },
        onError: (error) => {
            if (error?.response?.status === 401) {
                toast.error('Пожалуйста, войдите в систему или зарегистрируйтесь')
                return
            }
            toast.error('Не удалось оформить заказ')
        },
    })

    return {
        createOrder: mutate,
        isPending,
    }
}


export const extractOrders = (data) => {
    return Array.isArray(data?.data?.orders)
        ? data.data.orders
        : Array.isArray(data?.data)
            ? data.data
            : Array.isArray(data?.orders)
                ? data.orders
                : Array.isArray(data)
                    ? data
                    : []
}

export const useOrders = () => {
    const ordersQuery = useQuery({
        queryKey: ['orders'],
        queryFn: async () => {
            const resp = await $authApi.get('/orders')
            return resp.data
        },
    })

    return {
        data: ordersQuery.data,
        isLoading: ordersQuery.isLoading,
        isError: ordersQuery.isError,
    }
}
