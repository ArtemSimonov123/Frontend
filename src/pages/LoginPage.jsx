import { useState } from 'react'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()

    const newErrors = {}

    if (!email.includes('@')) {
      newErrors.email = 'Email має містити @'
    }

    if (password.length < 10) {
      newErrors.password = 'Пароль має бути не менше 10 символів'
    }

    setErrors(newErrors)
    setServerError('')

    if (Object.keys(newErrors).length > 0) return

    const res = await fetch('http://127.0.0.1:8000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        password
      })
    })

    const data = await res.json()

    if (res.ok) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      localStorage.removeItem('cart_guest')
      localStorage.removeItem('cartItems_guest')

      window.location.href = '/'
    } else {
      setServerError('Неправильний логін або пароль')
    }
  }

  return (
    <div className="container form-page">
      <h2 className="catalog-title">Вхід</h2>
      <p className="form-subtitle">
      Увійдіть у свій акаунт
      </p>

      <form className="auth-form" onSubmit={handleLogin}>

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        {serverError && <p className="error">{serverError}</p>}

        <button type="submit" className="buy-button">
          Увійти
        </button>

      </form>
    </div>
  )
}

export default LoginPage