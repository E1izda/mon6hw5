import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { $authApi } from '../api/axios'

export const extractCartProducts = (data) => {
    return Array.isArray(data?.data?.products)
        ? data.data.products
        : Array.isArray(data?.data?.items)
            ? data.data.items
            : Array.isArray(data?.data)
                ? data.data
                : Array.isArray(data)
                    ? data
                    : []
}

export const useCartStore = () => {
    const cartQuery = useQuery({
        queryKey: ['cart'],
        queryFn: async () => {
            const resp = await $authApi.get('/cart')
            return resp.data
        },
    })

    return {
        data: cartQuery.data,
        isLoading: cartQuery.isLoading,
        isError: cartQuery.isError,
    }
}

export const useAddToCart = () => {
    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: async (productId) => {
            const resp = await $authApi.post('/cart', { productId, quantity: 1 })
            return resp.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
        onError: (error) => {
            if (error?.response?.status === 401) {
                alert('Пожалуйста, войдите в систему или зарегистрируйтесь')
                return
            }
        },
    })

    return {
        addToCart: mutate,
        isPending,
    }
}

export const useRemoveFromCart = () => {
    const queryClient = useQueryClient()

    const { mutate, isPending, variables } = useMutation({
        mutationFn: async (productId) => {
            const resp = await $authApi.delete(`/cart/${productId}`)
            return resp.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
        onError: (error) => {
            if (error?.response?.status === 401) {
                alert('Пожалуйста, войдите в систему или зарегистрируйтесь')
                return
            }
        },
    })

    return {
        removeFromCart: mutate,
        isPending,
        removingProductId: variables,
    }
}
