import { useProductsStore } from '../store/products-store'
import { ProductCard } from '../components/product-card/product-card'

export const Home = () => {
    const { data, isLoading } = useProductsStore()

    if (isLoading) {
        return <p>Loading...</p>
    }

    const products = data?.data || []

    return (
        <>
            <h1>Catalog</h1>
            <ul>
                {products.map((item) => (
                    <ProductCard key={item._id} product={item} />
                ))}
            </ul>
        </>
    )
}
