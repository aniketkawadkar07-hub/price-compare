import { FiX } from 'react-icons/fi'
import './Comparison.css'

function Comparison({ products, onRemove, onClose }) {
  if (products.length === 0) return null

  const specs = [
    { label: 'Price', key: 'price' },
    { label: 'Rating', key: 'rating' },
    { label: 'Reviews', key: 'reviews' },
    { label: 'Seller', key: 'seller' },
    { label: 'Discount', key: 'discount' }
  ]

  return (
    <section className="comparison" id="comparison">
      <div className="comparison-container">
        <div className="comparison-header">
          <h2>Compare Products</h2>
          <button className="close-btn" onClick={onClose}>
            <FiX size={24} />
          </button>
        </div>

        <div className="comparison-table">
          <table>
            <thead>
              <tr>
                <th>Specifications</th>
                {products.map(product => (
                  <th key={product.id}>
                    <div className="product-col-header">
                     <div className="product-image-small">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="compare-product-img"
                      />
                    </div>
                      <h4>{product.name}</h4>
                      <button 
                        className="remove-btn"
                        onClick={() => onRemove(product.id)}
                      >
                        <FiX size={16} />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {specs.map((spec, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'even' : 'odd'}>
                  <td className="spec-label">{spec.label}</td>
                  {products.map(product => (
                    <td key={product.id} className="spec-value">
                      {spec.key === 'price' ? `₹${product.price.toLocaleString()}` : 
                       spec.key === 'rating' ? `${product.rating} ⭐` : 
                       spec.key === 'discount' ? `-${product.discount}%` : 
                       product[spec.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Comparison
