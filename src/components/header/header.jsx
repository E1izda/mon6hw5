import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/use-auth'
import './header.css'

export const Header = () => {
    const { isAuth, clear } = useAuth()
    const navigate = useNavigate()

    const navItems = [
        { to: '/', label: 'Главная' },
        { to: '/orders', label: 'Заказы' },
        { to: '/favorites', label: 'Избранное' },
        { to: '/cart', label: 'Корзина' },
    ]

    if (!isAuth) {
        navItems.push({ to: '/login', label: 'Авторизация' })
        navItems.push({ to: '/register', label: 'Регистрация' })
    }

    const handleLogout = () => {
        clear()
        localStorage.removeItem('token')
        navigate('/register')
    }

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
                {isAuth && (
                    <button type="button" className="header__link header__logout" onClick={handleLogout}>
                        Выйти
                    </button>
                )}
            </nav>
        </header>
    )
}
