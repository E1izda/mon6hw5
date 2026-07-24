import { extractOrders, useOrders } from '../../store/order-store'
import './orders-list.css'

const STATUS_LABELS = {
    pending: 'В обработке',
    confirmed: 'Подтверждён',
    shipped: 'Отправлен',
    delivered: 'Доставлен',
    cancelled: 'Отменён',
}

const formatDate = (value) => {
    if (!value) return '—'
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString('ru-RU')
}

const OrderItems = ({ items }) => {
    if (!Array.isArray(items) || items.length === 0) {
        return null
    }

    return (
        <ul className="orders-list__items">
            {items.map((item, index) => (
                <li key={index}>
                    {item.product?.name} × {item.quantity} — {item.price} ₽
                </li>
            ))}
        </ul>
    )
}

export const OrdersList = () => {
    const { data, isLoading, isError } = useOrders()

    if (isLoading) {
        return <p>Загрузка заказов...</p>
    }

    if (isError) {
        return <p>Пожалуйста, войдите в систему или зарегистрируйтесь</p>
    }

    const orders = extractOrders(data)

    if (orders.length === 0) {
        return <p>У вас пока нет заказов</p>
    }

    return (
        <ul className="orders-list">
            {orders.map((order) => (
                <li key={order._id} className="orders-list__order">
                    <div className="orders-list__header">
                        <span>Заказ №{order._id}</span>
                        <span>{formatDate(order.createdAt)}</span>
                        <span className="orders-list__status">
                            {STATUS_LABELS[order.status] || order.status}
                        </span>
                    </div>

                    <OrderItems items={order.items} />

                    <p className="orders-list__total">Итого: {order.totalPrice} ₽</p>

                    {order.deliveryAddress && (
                        <p className="orders-list__address">Адрес: {order.deliveryAddress}</p>
                    )}

                    {order.comment && (
                        <p className="orders-list__comment">Комментарий: {order.comment}</p>
                    )}
                </li>
            ))}
        </ul>
    )
}