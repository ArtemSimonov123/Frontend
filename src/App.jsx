import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'

import Header from './components/Header'
import Footer from './components/Footer'
import Spinner from './components/Spinner'
import GuestRoute from './components/GuestRoute'

import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import ProductDetails from './pages/ProductDetails'
import ContactPage from './pages/ContactPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [timer, setTimer] = useState(10)

  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem('user') || 'null')
  })

  const [cart, setCart] = useState(0)
  const [cartItems, setCartItems] = useState([])

  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('') 

  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('user') || 'null')
    setUser(currentUser)

    const cartKey = currentUser ? `cart_${currentUser.id}` : 'cart_guest'
    const cartItemsKey = currentUser ? `cartItems_${currentUser.id}` : 'cartItems_guest'

    setCart(Number(localStorage.getItem(cartKey)) || 0)
    setCartItems(JSON.parse(localStorage.getItem(cartItemsKey) || '[]'))

    setIsInitialized(true)
  }, [])

  useEffect(() => {
    if (!isInitialized) return

    const cartKey = user ? `cart_${user.id}` : 'cart_guest'
    localStorage.setItem(cartKey, cart)
  }, [cart, user, isInitialized])

  const handleRemoveFromCart = (productName) => {

    const index = cartItems.lastIndexOf(productName)
  
    if (index === -1) return
  
    const updatedItems = [...cartItems]
  
    updatedItems.splice(index, 1)
  
    setCartItems(updatedItems)
    setCart(prev => prev - 1)
  
  }

  useEffect(() => {
    if (!isInitialized) return

    const cartItemsKey = user ? `cartItems_${user.id}` : 'cartItems_guest'
    localStorage.setItem(cartItemsKey, JSON.stringify(cartItems))
  }, [cartItems, user, isInitialized])

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    if (timer <= 0) return

    const interval = setInterval(() => {
      setTimer(prev => prev - 1)
    }, 1200)

    return () => clearInterval(interval)
  }, [timer])

  useEffect(() => {
    let url = 'http://127.0.0.1:8000/api/products'

    if (category) {
      url += `?category=${category}`
    }

    fetch(url)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err))
  }, [category])

  const handleBuy = (productName) => {
    setCart(prev => prev + 1)
    setCartItems(prev => [...prev, productName])
  }

  if (isLoading) {
    return <Spinner />
  }

  return (
    <BrowserRouter>
      <div className="app">
        
      <Header
      cart={cart}
      cartItems={cartItems}
      onRemove={handleRemoveFromCart}
        />

        <main className="main">
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route 
              path="/catalog" 
              element={
                <CatalogPage 
                  products={products} 
                  onBuy={handleBuy}
                  setCategory={setCategory} 
                  timer={timer}
                /> 
              } 
            />

            <Route 
              path="/product/:id" 
              element={
                <ProductDetails 
                  products={products} 
                  onBuy={handleBuy} 
                  timer={timer}
                />
              } 
            />
            
            <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/login"
            element={
              <GuestRoute>
                <LoginPage />
              </GuestRoute>
            }
          />

          <Route
            path="/register"
            element={
              <GuestRoute>
                <RegisterPage />
              </GuestRoute>
            }
          />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App