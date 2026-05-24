import { FiStar } from 'react-icons/fi'
import './Testimonials.css'

function Testimonials() {
  const testimonials = [
    {
      name: 'Aniket',
      role: 'Student',
      content: 'The comparison feature is amazing!',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      name: 'Yashraj ',
      role: 'Student',
      content: 'PriceHub helped me save ₹15,000 on my laptop purchase. The comparison feature is amazing!',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      name: 'Rumaiza ',
      role: 'Student',
      content: 'I use PriceHub every time I need to buy something. Best platform for comparing prices!',
      rating: 5,
      avatar: '👩‍🎓'
    },
    {
      name: 'Krunal ',
      role: 'Student',
      content: 'Saves me hours of research. The interface is clean and user-friendly.',
      rating: 4.5,
      avatar: '👨‍💼'
    }
  ]

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <h2>What Our Users Say</h2>
        <p className="section-subtitle">Join thousands of happy customers saving money with PriceHub</p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="testimonial-card animate-scaleIn">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    size={16}
                    fill={i < Math.floor(testimonial.rating) ? '#ffd700' : 'none'}
                    color="#ffd700"
                  />
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.content}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
