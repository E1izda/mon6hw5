import { useQuery } from '@tanstack/react-query'
import { $mainApi } from '../api/axios'

export const useProductsStore = () => {        
    const productsQuery = useQuery({
        queryKey: ['products'],
        queryFn: async () => {
            const resp = await $mainApi.get('/products')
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
            const resp = await $mainApi.get(`/products/${id}`)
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