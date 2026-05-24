import { useState } from 'react'
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi'
import './Products.css'

const PRODUCTS = [
  { id: 1, name: 'iPhone 15 Pro', category: 'Smartphones', price: 99999, image: 'https://rukminim2.flixcart.com/image/1366/1366/xif0q/mobile/0/q/d/-original-imagtc4hzawdcp4g.jpeg?q=90', rating: 4.8, reviews: 2453, seller: 'Apple Store', discount: 10 },
  { id: 2, name: 'Samsung Galaxy S24', category: 'Smartphones', price: 79999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/a/8/s/-original-imahfz2tvjqak9v3.jpeg?q=70', rating: 4.6, reviews: 1876, seller: 'Samsung', discount: 15 },
  { id: 3, name: 'MacBook Pro 16"', category: 'Laptops', price: 249999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/computer/i/q/2/-original-imahh84ygfbd4kqr.jpeg?q=70', rating: 4.9, reviews: 3421, seller: 'Apple Store', discount: 8 },
  { id: 4, name: 'Dell XPS 15', category: 'Laptops', price: 189999, image: 'https://rukminim2.flixcart.com/image/312/312/jk01bww0/computer/x/5/z/dell-na-thin-and-light-laptop-original-imaf7fy9v5sbfsxp.jpeg?q=70', rating: 4.7, reviews: 2134, seller: 'Dell', discount: 12 },
  { id: 5, name: 'iPad Air', category: 'Tablets', price: 69999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/tablet/a/j/8/-original-imahayycxutmjsvm.jpeg?q=70', rating: 4.5, reviews: 1654, seller: 'Apple Store', discount: 9 },
  { id: 6, name: 'Samsung Tab S9', category: 'Tablets', price: 54999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/tablet/r/w/k/-original-imahjsydyfzkvgkr.jpeg?q=70', rating: 4.4, reviews: 1432, seller: 'Samsung', discount: 14 },
  { id: 7, name: 'Apple Watch Series 9', category: 'Wearables', price: 39999, image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/smartwatch/h/c/3/-original-imagte4syszvbmt2.jpeg?q=70', rating: 4.7, reviews: 2876, seller: 'Apple Store', discount: 11 },
  { id: 8, name: 'Sony WH-1000XM5', category: 'Audio', price: 29999, image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/headphone/r/g/5/sh12-premium-bluetooth-headset-with-noise-cancelation-technology-original-imahfj7tyzetqgjj.jpeg?q=70', rating: 4.8, reviews: 3256, seller: 'Sony', discount: 16 },
  { id: 9, name: 'Canon EOS R6', category: 'Cameras', price: 249999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/dslr-camera/c/b/h/-original-imahggetvf9yht9k.jpeg?q=70', rating: 4.9, reviews: 1243, seller: 'Canon', discount: 7 },
  { id: 10, name: 'GoPro Hero 12', category: 'Cameras', price: 39999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/sports-action-camera/5/s/g/wifi-dual-screen-smoothest-eis-2-0-anti-shake-chipset-sensor-original-imahjtw96q25veyp.jpeg?q=70', rating: 4.6, reviews: 987, seller: 'GoPro', discount: 13 },
  { id: 11, name: 'DJI Air 3S', category: 'Drones', price: 79999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/drone/v/z/v/102-60-1-4k-dual-camera-mini-drone-e88-pro-foldable-wifi-with-original-imahgpus93bhzfdh.jpeg?q=70', rating: 4.7, reviews: 1567, seller: 'DJI', discount: 10 },
  { id: 12, name: 'Nintendo Switch OLED', category: 'Gaming', price: 34999, image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/gamingconsole/f/e/c/64-switch-oled-console-with-white-joy-con-nintendo-no-original-imah54y89fzfwe97.jpeg?q=70', rating: 4.5, reviews: 2145, seller: 'Nintendo', discount: 12 },
  { id: 13, name: 'iPad Air', category: 'Tablets', price: 69999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/tablet/a/j/8/-original-imahayycxutmjsvm.jpeg?q=70', rating: 4.5, reviews: 1654, seller: 'Apple Store', discount: 9 },
  { id: 14, name: 'PS5', category: 'Gaming', price: 34999, image: 'https://rukminim2.flixcart.com/image/612/612/xif0q/gamingconsole/3/k/r/-original-imahn4qmgjzvpgge.jpeg?q=70', rating: 4.5, reviews: 2145, seller: 'Nintendo', discount: 12 },
  { id: 15, name: 'iPhone 14 Plus', category: 'Smartphones', price: 69999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/c/4/d/-original-imaghx9qygjjg8hz.jpeg?q=70', rating: 4., reviews: 3453, seller: 'Apple Store', discount: 10 },
  { id: 16, name: 'Samsung Galaxy fold', category: 'Smartphones', price: 79999, image: 'https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/h/1/f/-original-imahfvuaymesgerk.jpeg?q=70', rating: 4.6, reviews: 1876, seller: 'Samsung', discount: 15 }

]

function Products({ onAddToComparison, onAddToWishlist, wishlist }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('popular')

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))]

  let filtered = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price)
  if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price)
  if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating)

  const isWishlisted = (productId) => wishlist.some(p => p.id === productId)

  return (
    <section className="products" id="products">
      <div className="products-container">
        <h2>Explore Our Products</h2>
        <p className="section-subtitle">Compare prices and find the best deals on thousands of products</p>

        {/* Filters */}
        <div className="filters-bar">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="filter-input"
            />
          </div>

          <div className="category-filter">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="sort-filter">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
              <option value="popular">Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filtered.map(product => (
            <div key={product.id} className="product-card animate-scaleIn">
              <div className="product-header">
                <div className="product-image">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-img"
                    />
                    </div>
                <button 
                  className={`wishlist-btn ${isWishlisted(product.id) ? 'active' : ''}`}
                  onClick={() => onAddToWishlist(product)}
                >
                  <FiHeart size={20} />
                </button>
                {product.discount > 0 && (
                  <div className="discount-badge">-{product.discount}%</div>
                )}
              </div>

              <div className="product-body">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-category">{product.category}</p>
                
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        size={14}
                        fill={i < Math.floor(product.rating) ? '#ffd700' : 'none'}
                        color="#ffd700"
                      />
                    ))}
                  </div>
                  <span className="rating-text">{product.rating} ({product.reviews})</span>
                </div>

                <div className="product-seller">
                  <span className="seller-label">By: {product.seller}</span>
                </div>

                <div className="product-footer">
                  <div className="price-section">
                    <span className="price">₹{product.price.toLocaleString()}</span>
                  </div>
                  <button 
                    className="compare-btn"
                    onClick={() => onAddToComparison(product)}
                  >
                    <FiShoppingCart size={16} />
                    Compare
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="no-results">
            <p>No products found matching your criteria</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Products
