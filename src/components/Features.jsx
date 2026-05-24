import { FiTrendingUp, FiShield, FiZap, FiFilter } from 'react-icons/fi'
import './Features.css'

function Features() {
  const features = [
    {
      icon: <FiTrendingUp size={40} />,
      title: 'Price Tracking',
      description: 'Track price changes over time and get notified when prices drop'
    },
    {
      icon: <FiShield size={40} />,
      title: 'Secure Shopping',
      description: 'Shop with confidence with our trusted seller verification system'
    },
    {
      icon: <FiZap size={40} />,
      title: 'Real-time Updates',
      description: 'Get instant updates on new products and price changes'
    },
    {
      icon: <FiFilter size={40} />,
      title: 'Advanced Filters',
      description: 'Filter by price, brand, rating, and more to find exactly what you need'
    }
  ]

  return (
    <section className="features" id="features">
      <div className="features-container">
        <h2>Why Choose PriceHub?</h2>
        <p className="section-subtitle">Powerful features to help you save money and make smarter purchases</p>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card animate-slideInUp">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
