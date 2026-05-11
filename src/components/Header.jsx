import { NavLink } from 'react-router-dom'
import { useState } from 'react'

function Header({ cart, cartItems, onRemove }) {

  const [showCart, setShowCart] = useState(false)

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user'))

  const isAuth = !!token

  const counts = {}

  cartItems.forEach(item => {
    counts[item] = (counts[item] || 0) + 1
  })

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    window.location.reload()
  }

  return (
    <header className="header">

      <div className="container header-container">

        <h1 className="logo">
          Internet-shop
        </h1>

        <nav className="nav">

          <NavLink to="/" className="nav-link">
            Головна
          </NavLink>

          <NavLink to="/catalog" className="nav-link">
            Каталог
          </NavLink>

          <NavLink to="/contact" className="nav-link">
            Контакти
          </NavLink>

          {isAuth ? (
            <>

              <span className="nav-link">
                {user?.name}
              </span>

              <span
                className="nav-link"
                onClick={handleLogout}
                style={{ cursor: 'pointer' }}
              >
                Вийти
              </span>

            </>
          ) : (
            <>

              <NavLink to="/login" className="nav-link">
                Логін
              </NavLink>

              <NavLink to="/register" className="nav-link">
                Реєстрація
              </NavLink>

            </>
          )}

          <div className="cart-wrapper">

            <span
              className="nav-link"
              onClick={() => setShowCart(!showCart)}
              style={{ cursor: 'pointer' }}
            >
              Кошик: {cart}
            </span>

            {showCart && (

              <div className="cart-popup">

                {cartItems.length === 0 ? (

                  <p>Кошик порожній</p>

                ) : (

                  Object.entries(counts).map(([name, count]) => (

                    <div
                      key={name}
                      className="cart-item"
                    >

                      <p>
                        {name} x{count}
                      </p>

                      <button
                        className="remove-cart-btn"
                        onClick={() => onRemove(name)}
                      >
                        −
                      </button>

                    </div>

                  ))

                )}

              </div>

            )}

          </div>

        </nav>

      </div>

    </header>
  )
}

export default Header