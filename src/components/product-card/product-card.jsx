import { Link } from 'react-router-dom'
import { useToggleFavorite } from '../../store/products-store'

export const ProductCard = ({ product }) => {
    const { toggleFavorite, isPending } = useToggleFavorite()

    const handleFavoriteClick = (event) => {
        event.preventDefault()
        event.stopPropagation()

        toggleFavorite({ id: product._id, isFavorite: product.isFavorite })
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
        </li>
    )
}