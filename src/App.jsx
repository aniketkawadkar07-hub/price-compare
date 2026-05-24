import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Comparison from './components/Comparison'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [selectedProducts, setSelectedProducts] = useState([])
  const [showComparison, setShowComparison] = useState(false)
  const [wishlist, setWishlist] = useState([])

  const handleAddToComparison = (product) => {
    if (selectedProducts.length < 3) {
      setSelectedProducts([...selectedProducts, product])
      setShowComparison(true)
    } else {
      alert('You can compare maximum 3 products')
    }
  }

  const handleRemoveFromComparison = (productId) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId))
  }

  const handleAddToWishlist = (product) => {
    if (!wishlist.find(p => p.id === product.id)) {
      setWishlist([...wishlist, product])
    } else {
      setWishlist(wishlist.filter(p => p.id !== product.id))
    }
  }

  return (
    <div className="App">
      <Navbar wishlistCount={wishlist.length} />
      <Hero />
      {showComparison && selectedProducts.length > 0 && (
        <Comparison 
          products={selectedProducts} 
          onRemove={handleRemoveFromComparison}
          onClose={() => setShowComparison(false)}
        />
      )}
      <Products 
        onAddToComparison={handleAddToComparison}
        onAddToWishlist={handleAddToWishlist}
        wishlist={wishlist}
      />
      <Features />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App
