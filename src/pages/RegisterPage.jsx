import { useState } from 'react'

function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [errors, setErrors] = useState({})

  const handleRegister = async (e) => {
    e.preventDefault()

    const newErrors = {}

    if (!name) {
      newErrors.name = "Ім'я не може бути порожнім"
    }

    if (!email.includes('@')) {
      newErrors.email = 'Email має містити @'
    }

    if (password.length < 10) {
      newErrors.password = 'Пароль має бути не менше 10 символів'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    const res = await fetch('http://127.0.0.1:8000/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        password
      })
    })

    const data = await res.json()

    if (res.ok) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      alert('Реєстрація успішна')
      window.location.href = '/'
    } else {
      alert('Помилка реєстрації')
    }
  }

  return (
    <div className="container form-page">
      <h2 className="catalog-title">Реєстрація</h2>
      <p className="form-subtitle">
      Створіть новий акаунт
      </p>

      <form className="auth-form" onSubmit={handleRegister}>

        <input
          type="text"
          placeholder="Ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p className="error">{errors.name}</p>}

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

        <button type="submit" className="buy-button">
          Зареєструватись
        </button>

      </form>
    </div>
  )
}

export default RegisterPage