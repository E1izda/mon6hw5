import { useState } from 'react'
import { useCreateOrder } from '../../store/order-store'
import './checkout-form.css'

export const CheckoutForm = ({ products }) => {
    const [deliveryAddress, setDeliveryAddress] = useState('')
    const [comment, setComment] = useState('')
    const [touched, setTouched] = useState(false)

    const { createOrder, isPending } = useCreateOrder()

    const isAddressValid = deliveryAddress.trim().length > 0
    const hasProducts = products.length > 0
    const isFormValid = isAddressValid && hasProducts
    const showAddressError = touched && !isAddressValid

    const handleSubmit = (event) => {
        event.preventDefault()
        setTouched(true)

        if (!isFormValid || isPending) {
            return
        }

        const items = products.map((item) => {
            const product = item.product || item
            const quantity = item.quantity || 1

            return {
                productId: product._id,
                quantity,
                price: product.price,
            }
        })

        createOrder({ items, deliveryAddress: deliveryAddress.trim(), comment: comment.trim() })
    }

    return (
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <h3>Оформление заказа</h3>

            <div className="checkout-form__field">
                <label htmlFor="deliveryAddress">Адрес доставки *</label>
                <input
                    id="deliveryAddress"
                    type="text"
                    placeholder="г. Бишкек, ул. Киевская 120"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    onBlur={() => setTouched(true)}
                    className={showAddressError ? 'checkout-form__input--error' : ''}
                />
                {showAddressError && (
                    <p className="checkout-form__error">Укажите адрес доставки</p>
                )}
            </div>

            <div className="checkout-form__field">
                <label htmlFor="comment">Комментарий</label>
                <textarea
                    id="comment"
                    placeholder="Например: позвонить за час"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                />
            </div>

            {touched && !hasProducts && (
                <p className="checkout-form__error">В корзине нет товаров</p>
            )}

            <button type="submit" disabled={!isFormValid || isPending}>
                {isPending ? 'Отправка...' : 'Оформить заказ'}
            </button>
        </form>
    )
}
