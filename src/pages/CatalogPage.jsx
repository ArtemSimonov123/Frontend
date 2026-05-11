import ProductCard from '../components/ProductCard'

function CatalogPage({ products, onBuy, setCategory, timer }) {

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

        <h2 className="catalog-title">Каталог товарів</h2>

        <select
          className="category-select"
          onChange={(e) => setCategory(e.target.value)}
        >

          <option value="">Всі</option>
          <option value="техніка">Техніка</option>
          <option value="аудіо">Аудіо</option>
          <option value="периферія">Периферія</option>

        </select>

        <div className="products-grid">

          {products.map(product => (

            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              author={product.author}
              price={product.price}
              image={product.image}
              onBuy={onBuy}
            />

          ))}

        </div>

      </div>

    </>
  )
}

export default CatalogPage