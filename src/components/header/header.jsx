import { NavLink } from 'react-router-dom'
import './header.css'

const navItems = [
    { to: '/', label: 'Главная' },
    { to: '/orders', label: 'Заказы' },
    { to: '/favorites', label: 'Избранное' },
    { to: '/cart', label: 'Корзина' },
    { to: '/login', label: 'Авторизация' },
    { to: '/register', label: 'Регистрация' }
]

export const Header = () => {
    return (
        <header className="header">
            <div className="header__brand">
                <div className="header__logo">M</div>
                <div>
                    <p className="header__title">Market</p>
                    <p className="header__subtitle">Premium experience</p>
                </div>
            </div>

            <nav className="header__nav" aria-label="Primary navigation">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `header__link ${isActive ? 'header__link--active' : ''}`
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </header>
    )
}
