import { useState } from 'react'

function ContactPage() {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const [errors, setErrors] = useState({})

  const handleSubmit = async (e) => {

    e.preventDefault()

    const newErrors = {}

    if (!email.includes('@')) {
      newErrors.email = 'Email має містити @'
    }

    if (message.length < 10) {
      newErrors.message = 'Повідомлення має бути не менше 10 символів'
    }

    if (!name) {
      newErrors.name = "Ім'я не може бути порожнім"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {

      try {

        const response = await fetch('http://127.0.0.1:8000/api/contact', {

          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            name,
            email,
            message
          })

        })

        const data = await response.json()

        alert(data.message)

        setName('')
        setEmail('')
        setMessage('')

      } catch (error) {

        alert('Помилка сервера')

      }
    }
  }

  return (

    <div className="container form-page">

      <h2 className="catalog-title">Контакти</h2>

      <p className="form-subtitle">
      Залиште повідомлення і ми зв’яжемось з вами
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Ваше ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {errors.name && (
          <p className="error">{errors.name}</p>
        )}

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {errors.email && (
          <p className="error">{errors.email}</p>
        )}

        <textarea
          placeholder="Ваше повідомлення"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        {errors.message && (
          <p className="error">{errors.message}</p>
        )}

        <button type="submit" className="buy-button">
          Надіслати повідомлення
        </button>

      </form>

    </div>
  )
}

export default ContactPage