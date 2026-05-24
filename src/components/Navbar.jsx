import { useState } from 'react'
import { FiSearch, FiShoppingCart, FiMenu, FiX, FiHeart, FiUser } from 'react-icons/fi'
import { AiOutlineHome } from 'react-icons/ai'
import './Navbar.css'

function Navbar({ wishlistCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <div className="logo-icon">
            <FiShoppingCart size={24} />
          </div>
          <span className="logo-text">PriceHub</span>
        </div>

        {/* Menu Toggle for Mobile */}
        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Navigation Links */}
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home"><AiOutlineHome size={18} /> Home</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#comparison">Compare</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Search Bar */}
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-btn">
            <FiSearch size={20} />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="nav-actions">
          <button className="action-btn wishlist-btn">
            <FiHeart size={20} />
            <span className="badge">{wishlistCount}</span>
          </button>
          <button className="action-btn user-btn">
            <FiUser size={20} />
          </button>
          <button className="action-btn cart-btn">
            <FiShoppingCart size={20} />
            <span className="badge">0</span>
          </button>
          <button className="cta-btn">Sign In</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
