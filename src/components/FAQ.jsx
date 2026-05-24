import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import './FAQ.css'

function FAQ() {
  const [openFAQ, setOpenFAQ] = useState(0)

  const faqs = [
    {
      question: 'How does PriceHub work?',
      answer: 'PriceHub aggregates prices from multiple sellers and platforms, allowing you to compare prices in real-time and find the best deals.'
    },
    {
      question: 'Is PriceHub free to use?',
      answer: 'Yes, PriceHub is completely free to use. You can compare prices, track price changes, and create wishlists without any subscription.'
    },
    {
      question: 'How can I track price drops?',
      answer: 'You can add products to your wishlist and enable price alerts. We will notify you via email when the price drops.'
    },
    {
      question: 'Are the sellers on PriceHub verified?',
      answer: 'Yes, all sellers on our platform are verified and trusted. We conduct regular audits to ensure quality and reliability.'
    },
    {
      question: 'Can I compare more than 3 products?',
      answer: 'Currently, you can compare up to 3 products at a time. This helps you focus on the best options without overwhelming information.'
    }
  ]

  return (
    <section className="faq" id="faq">
      <div className="faq-container">
        <h2>Frequently Asked Questions</h2>
        <p className="section-subtitle">Get answers to common questions about PriceHub</p>

        <div className="faq-items">
          {faqs.map((faq, idx) => (
            <div key={idx} className="faq-item">
              <button
                className={`faq-question ${openFAQ === idx ? 'active' : ''}`}
                onClick={() => setOpenFAQ(openFAQ === idx ? -1 : idx)}
              >
                <span>{faq.question}</span>
                <FiChevronDown size={20} className="chevron" />
              </button>
              {openFAQ === idx && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
