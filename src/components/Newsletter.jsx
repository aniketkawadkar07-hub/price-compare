import { useState } from 'react'
import { FiMail, FiArrowRight } from 'react-icons/fi'
import './Newsletter.css'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <section className="newsletter">
      <div className="newsletter-container">
        <div className="newsletter-content">
          <FiMail size={40} />
          <h2>Get Price Alerts & Exclusive Deals</h2>
          <p>Subscribe to our newsletter and never miss out on great deals and price drops</p>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">
              <FiArrowRight size={20} />
              Subscribe
            </button>
          </form>

          {subscribed && (
            <div className="success-message">✓ Thanks for subscribing!</div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Newsletter
