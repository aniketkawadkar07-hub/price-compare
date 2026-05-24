import { FiArrowRight } from 'react-icons/fi'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">

      {/* LEFT SIDE */}

      <div className="hero-content">

        <h1 className="hero-title">
          Find the <span className="highlight">Best Prices</span> for Your Favorite Products
        </h1>

        <p className="hero-subtitle">
          Compare prices across multiple sellers in real-time.
          Save money, get better deals, and shop smarter.
        </p>

        {/* SEARCH BAR */}

        <div className="hero-search">

          <input
            type="text"
            placeholder="Search for products, brands, or categories..."
            className="hero-input"
          />

          <button className="hero-search-btn">
            <FiArrowRight size={20} />
            Search
          </button>

        </div>

        {/* STATS */}

        <div className="hero-stats">

          <div className="stat">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Products</span>
          </div>

          <div className="stat">
            <span className="stat-number">100+</span>
            <span className="stat-label">Sellers</span>
          </div>

          <div className="stat">
            <span className="stat-number">1M+</span>
            <span className="stat-label">Users</span>
          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="hero-image">

        {/* CARD 1 */}

        <div className="floating-card card-1">

          <div className="product-preview">

            <div className="product-img">
              <img
                src='https://rukminim2.flixcart.com/image/1366/1366/xif0q/mobile/0/q/d/-original-imagtc4hzawdcp4g.jpeg?q=90'
                alt="iPhone"
              />
            </div>

            <p>iPhone 15 Pro</p>

            <p className="price">₹79,999</p>

          </div>

        </div>

        {/* CARD 2 */}

        <div className="floating-card card-2">

          <div className="product-preview">

            <div className="product-img">
              <img
                src="https://rukminim2.flixcart.com/image/312/312/xif0q/computer/i/q/2/-original-imahh84ygfbd4kqr.jpeg?q=70"
                alt="MacBook"
              />
            </div>

            <p>MacBook Pro</p>

            <p className="price">₹1,39,999</p>

          </div>

        </div>

        {/* CARD 3 */}

        <div className="floating-card card-3">

          <div className="product-preview">

            <div className="product-img">
              <img
                src="https://rukminim2.flixcart.com/image/612/612/xif0q/smartwatch/h/c/3/-original-imagte4syszvbmt2.jpeg?q=70"
                alt="Apple Watch"
              />
            </div>

            <p>Apple Watch</p>

            <p className="price">₹29,999</p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero