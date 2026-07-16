import { useFavoritesStore } from '../store/products-store'
import { ProductCard } from '../components/product-card/product-card'

export const Favorites = () => {
    const { data, isLoading, isError } = useFavoritesStore()

    if (isLoading) {
        return <p>Loading...</p>
    }

    if (isError) {
        return <p>Пожалуйста, войдите в систему или зарегистрируйтесь</p>
    }

    const products = data?.data?.products || []

    return (
        <>
            <h1>Избранное</h1>
            {products.length === 0 ? (
                <p>В избранном пока ничего нет</p>
            ) : (
                <ul>
                    {products.map((item) => (
                        <ProductCard key={item._id} product={{ ...item, isFavorite: true }} />
                    ))}
                </ul>
            )}
        </>
    )
}