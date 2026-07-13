import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProductStore } from '../store/products-store'

export const Product = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { data, isLoading, isError, error } = useProductStore(id)

    const is404 = isError && error?.response?.status === 404

    useEffect(() => {
        if (is404) {
            navigate('/', { replace: true })
        }
    }, [is404, navigate])

    if (isLoading) {
        return <p>Loading...</p>
    }

    if (is404) {
        return null
    }

    if (isError) {
        return <p>Не удалось загрузить товар.</p>
    }

    const product = data?.data

    if (!product) {
        return <p>Товар не найден.</p>
    }

    return (
        <div className="product">
            {product.image && (
                <img className="product__image" src={product.image} alt={product.name} />
            )}
            <h1 className="product__name">{product.name}</h1>
            <p className="product__price">{product.price} ₽</p>
            <p className="product__description">{product.description}</p>
        </div>
    )
}
