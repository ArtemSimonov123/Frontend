import { useParams, useNavigate } from 'react-router-dom'

function ProductDetails({ products, onBuy, timer }) {

  const { id } = useParams()
  const navigate = useNavigate()

  const product = products.find(p => p.id === Number(id))

  if (!product) {
    return <p>Товар не знайдено</p>
  }

  return (
    <>

      <div className="banner">
        {timer > 0 ? (
          <p>Безкоштовна доставка ще {timer} сек</p>
        ) : (
          <p>Акція завершилась</p>
        )}
      </div>

      <div className="container">

        <div className="product-details">

          <img
            src={product.image}
            className="details-image"
          />

          <div className="details-info">

            <h2 className="details-title">
              {product.name}
            </h2>

            <p>
              <b>Бренд:</b> {product.author}
            </p>

            <p>
              <b>Ціна:</b> {product.price} грн
            </p>

            <p className="details-description">
              {product.description}
            </p>

            <button
              className="buy-button"
              onClick={() => onBuy(product.name)}
            >
              Купити
            </button>

            <button
              className="back-button"
              onClick={() => navigate('/catalog')}
            >
              Назад до каталогу
            </button>

          </div>

        </div>

      </div>

    </>
  )
}

export default ProductDetails