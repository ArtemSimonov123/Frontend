import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function ProductCard({ id, name, author, price, image, onBuy }) {
  const [count, setCount] = useState(() => {
    return Number(localStorage.getItem(name)) || 0
  })

  const handleBuy = () => {
    setCount(prev => prev + 1)
    onBuy(name)
  }


  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      
      <h3 className="product-title">{name}</h3>
      <p className="product-author">Бренд: {author}</p>
      <p className="product-price">Ціна: {price} грн</p>

    <div className="product-actions">
      <button className="buy-button" onClick={handleBuy}>
        Купити
      </button>

      <Link to={`/product/${id}`} className="details-button">
        Детальніше
      </Link>
    </div>
      </div>
  )
}

export default ProductCard