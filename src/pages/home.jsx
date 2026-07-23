import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProductsStore } from '../store/products-store'
import { ProductCard } from '../components/product-card/product-card'

export const Home = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const { data, isLoading } = useProductsStore()

    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const minPrice = searchParams.get('minPrice') || ''
    const maxPrice = searchParams.get('maxPrice') || ''

    const products = data?.data || []

    const getCategoryValue = (categoryData) => {
        if (!categoryData) return ''
        if (typeof categoryData === 'string') return categoryData
        return categoryData._id || categoryData.name || categoryData.title || ''
    }

    const getCategoryLabel = (categoryData) => {
        if (!categoryData) return ''
        if (typeof categoryData === 'string') return categoryData
        return categoryData.name || categoryData.title || categoryData._id || ''
    }

    const categories = useMemo(() => {
        const unique = new Set()
        products.forEach((product) => {
            const value = getCategoryValue(product.category)
            if (value) {
                unique.add(value)
            }
        })
        return Array.from(unique)
    }, [products])

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const title = String(product.name || '').toLowerCase()
            const description = String(product.description || '').toLowerCase()
            const searchValue = search.trim().toLowerCase()

            if (searchValue && !title.includes(searchValue) && !description.includes(searchValue)) {
                return false
            }

            if (category) {
                const productCategory = getCategoryValue(product.category)
                if (productCategory !== category) {
                    return false
                }
            }

            const price = Number(product.price)
            if (minPrice) {
                const min = Number(minPrice)
                if (!Number.isNaN(min) && price < min) {
                    return false
                }
            }

            if (maxPrice) {
                const max = Number(maxPrice)
                if (!Number.isNaN(max) && price > max) {
                    return false
                }
            }

            return true
        })
    }, [products, search, category, minPrice, maxPrice])

    const updateParam = (key, value) => {
        const nextParams = new URLSearchParams(searchParams)

        if (value) {
            nextParams.set(key, value)
        } else {
            nextParams.delete(key)
        }

        setSearchParams(nextParams)
    }

    if (isLoading) {
        return <p>Loading...</p>
    }

    return (
        <>
            <h1>Catalog</h1>

                    <label>
                        Поиск
                        <input
                            type="text"
                            value={search}
                            onChange={(event) => updateParam('search', event.target.value)}
                            placeholder="Название или описание"
                        />
                    </label>

                    <label>
                        Категория
                        <select
                            value={category}
                            onChange={(event) => updateParam('category', event.target.value)}
                        >
                            <option value="">Все категории</option>
                            {categories.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label>
                        Мин. цена
                        <input
                            type="number"
                            min="0"
                            value={minPrice}
                            onChange={(event) => updateParam('minPrice', event.target.value)}
                            placeholder="0"
                        />
                    </label>

                    <label>
                        Макс. цена
                        <input
                            type="number"
                            min="0"
                            value={maxPrice}
                            onChange={(event) => updateParam('maxPrice', event.target.value)}
                            placeholder="0"
                        />
                    </label>
            

                {filteredProducts.map((item) => (
                    <ProductCard key={item._id} product={item} />
                ))}
        </>
    )
}
