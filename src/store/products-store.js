import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { $authApi } from '../api/axios'

export const useProductsStore = () => {        
    const productsQuery = useQuery({
        queryKey: ['products'],
        queryFn: async () => {
            const resp = await $authApi.get('/products')
            return resp.data
        },
    })

    return {
        data: productsQuery.data,
        isLoading: productsQuery.isLoading,
    }
}

export const useProductStore = (id) => {        
    const productQuery = useQuery({
        queryKey: ['product', id],
        queryFn: async () => {
            const resp = await $authApi.get(`/products/${id}`)
            return resp.data
        },
        enabled: !!id,
        retry: false,
    })

    return {
        data: productQuery.data,
        isLoading: productQuery.isLoading,
        isError: productQuery.isError,
        error: productQuery.error,
    }
}

export const useFavoritesStore = () => {
    const favoritesQuery = useQuery({
        queryKey: ['favorites'],
        queryFn: async () => {
            const resp = await $authApi.get('/favorites')
            return resp.data
        },
    })

    return {
        data: favoritesQuery.data,
        isLoading: favoritesQuery.isLoading,
        isError: favoritesQuery.isError,
    }
}

export const useToggleFavorite = () => {
    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: async ({ id, isFavorite }) => {
            if (isFavorite) {
                const resp = await $authApi.delete(`/favorites/${id}`)
                return resp.data
            }

            const resp = await $authApi.post('/favorites', { productId: id })
            return resp.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] })
            queryClient.invalidateQueries({ queryKey: ['product'] })
            queryClient.invalidateQueries({ queryKey: ['favorites'] })
        },
        onError: (error) => {
            if (error?.response?.status === 401) {
                alert('Пожалуйста, войдите в систему или зарегистрируйтесь')
                return
            }
        },
    })

    return {
        toggleFavorite: mutate,
        isPending,
    }
}