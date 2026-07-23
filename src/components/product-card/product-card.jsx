import { Link } from 'react-router-dom'
import { useToggleFavorite } from '../../store/products-store'
import { useAddToCart } from '../../store/cart-store'

export const ProductCard = ({ product }) => {
    const { toggleFavorite, isPending } = useToggleFavorite()
    const { addToCart, isPending: isAddingToCart } = useAddToCart()

    const handleFavoriteClick = (event) => {
        event.preventDefault()
        event.stopPropagation()

        toggleFavorite({ id: product._id, isFavorite: product.isFavorite })
    }

    const handleAddToCartClick = (event) => {
        event.preventDefault()
        event.stopPropagation()

        addToCart(product._id)
    }

    return (
        <li className="product-card">
            <button
                type="button"
                className={`product-card__favorite ${product.isFavorite ? 'product-card__favorite--active' : ''}`}
                onClick={handleFavoriteClick}
                disabled={isPending}
                aria-label={product.isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            >
                {product.isFavorite ? '💗' : '🤍'}
            </button>

            <Link to={`/product/${product._id}`}>
                <h4>{product.name}</h4>
                <p>{product.description}</p>
                <p>{product.price}</p>
            </Link>

            <button
                type="button"
                className="product-card__add-to-cart"
                onClick={handleAddToCartClick}
                disabled={isAddingToCart}
            >
                Добавить в корзину
            </button>
        </li>
    )
}
