import { Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

function GuestRoute({ children }) {

  const token = localStorage.getItem('token')
  const [redirect, setRedirect] = useState(false)

  useEffect(() => {

    if (token) {
      alert('Ви вже увійшли в систему')
      setRedirect(true)
    }

  }, [])

  if (redirect) {
    return <Navigate to="/" />
  }

  if (token) {
    return null
  }

  return children
}

export default GuestRoute