import { Link } from 'react-router-dom'

function HomePage() {

  return (

    <div className="container">

      <section className="hero-section">

        <h1 className="main-title">
          Сучасний інтернет-магазин техніки
        </h1>

        <p className="main-text">
          Купуйте техніку, аудіо-пристрої та периферію
          за вигідними цінами з швидкою доставкою.
        </p>

        <Link to="/catalog" className="details-button">
          Перейти до каталогу
        </Link>

      </section>

      <section className="advantages-section">

        <div className="advantage-card">
          <h3>Швидка доставка</h3>

          <p>
            Доставка товарів по всій Україні
            у найкоротші терміни.
          </p>
        </div>

        <div className="advantage-card">
          <h3>Якісна техніка</h3>

          <p>
            У магазині представлена тільки
            перевірена продукція.
          </p>
        </div>

        <div className="advantage-card">
          <h3>Підтримка клієнтів</h3>

          <p>
            Зворотний зв'язок через форму
            контактів.
          </p>
        </div>

      </section>

    </div>
  )
}

export default HomePage