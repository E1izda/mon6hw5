import { useCartStore, useRemoveFromCart } from '../store/cart-store'
import { CheckoutForm } from '../components/checkout-form/checkout-form'

export const Cart = () => {
    const { data, isLoading, isError } = useCartStore()
    const { removeFromCart, isPending, removingProductId } = useRemoveFromCart()

    if (isLoading) {
        return <p>Loading...</p>
    }

    if (isError) {
        return <p>Пожалуйста, войдите в систему или зарегистрируйтесь</p>
    }

    const products = Array.isArray(data?.data?.products)
        ? data.data.products
        : Array.isArray(data?.data?.items)
            ? data.data.items
            : Array.isArray(data?.data)
                ? data.data
                : Array.isArray(data)
                    ? data
                    : []

    const handleRemove = (productId) => {
        removeFromCart(productId)
    }

    return (
        <>
            <h1>Корзина</h1>

            {products.length === 0 ? (
                <p>В корзине пока ничего нет</p>
            ) : (
                <ul className="cart-list">
                    {products.map((item) => {
                        const product = item.product || item
                        const quantity = item.quantity || 1
                        const isRemoving = isPending && removingProductId === product._id

                        return (
                            <li key={product._id} className="cart-item">
                                <div className="cart-item__info">
                                    <h4>{product.name}</h4>
                                    <p>{product.price} ₽ × {quantity}</p>
                                </div>

                                <button
                                    type="button"
                                    className="cart-item__remove"
                                    onClick={() => handleRemove(product._id)}
                                    disabled={isRemoving}
                                >
                                    Удалить
                                </button>
                            </li>
                        )
                    })}
                </ul>
            )}

            <CheckoutForm products={products} />
        </>
    )
}
