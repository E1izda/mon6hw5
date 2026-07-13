import { Link } from 'react-router-dom'

export const ProductCard = ({ product }) => {
    return (
        <li className="product-card">
            <Link to={`/product/${product._id}`}>
                <h4>{product.name}</h4>
                <p>{product.description}</p>
                <p>{product.price}</p>
            </Link>
        </li>
    )
}