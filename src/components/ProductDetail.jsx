import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiHeart } from 'react-icons/fi';
import { FiHeart as FiHeartFilled } from 'react-icons/fi';
import products from '../data/products';
import { useWishlist } from '../context/WishlistContext';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToWishlist, isInWishlist } = useWishlist();

  const product = products.find((p) => p.id === parseInt(id));
  const isFavorited = isInWishlist(product?.id);

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-red-500 mb-4">Product Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-yellow-400 text-black px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const prices = [
    { site: 'Amazon', price: product.amazon, link: 'https://amazon.com', icon: '🛒' },
    { site: 'Flipkart', price: product.flipkart, link: 'https://flipkart.com', icon: '📦' },
    { site: 'Croma', price: product.croma, link: 'https://croma.com', icon: '🎯' },
    { site: 'Reliance', price: product.reliance, link: 'https://reliancedigital.in', icon: '🏪' },
  ];

  const minPrice = Math.min(...prices.map((p) => p.price));
  const maxPrice = Math.max(...prices.map((p) => p.price));
  const savings = maxPrice - minPrice;

  const sortedPrices = [...prices].sort((a, b) => a.price - b.price);

  const averagePrice = Math.round(prices.reduce((sum, p) => sum + p.price, 0) / prices.length);

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Blur Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/20 blur-[140px] rounded-full"></div>

      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10 px-10 py-5">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 hover:text-yellow-400 transition text-lg font-semibold"
        >
          <FiArrowLeft size={24} /> Back
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-10 relative z-10 mt-10">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Product Image */}
          <div className="flex items-center justify-center">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 w-full">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-contain"
              />
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-yellow-400 text-lg font-bold mb-2">{product.category}</div>
                <h1 className="text-6xl font-bold mb-4">{product.name}</h1>
              </div>
              <button
                onClick={() => addToWishlist(product)}
                className={`p-3 rounded-full transition ${
                  isFavorited
                    ? 'bg-red-500 hover:bg-red-600'
                    : 'bg-white/10 hover:bg-white/20 border border-white/20'
                }`}
              >
                {isFavorited ? (
                  <FiHeartFilled size={28} className="text-white" />
                ) : (
                  <FiHeart size={28} className="text-white" />
                )}
              </button>
            </div>
            <p className="text-xl text-gray-400 mb-8">Compare prices across all major e-commerce platforms</p>

            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-4 mb-10">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-sm">Cheapest</p>
                <p className="text-2xl font-bold text-green-400">₹{minPrice}</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-sm">Most Expensive</p>
                <p className="text-2xl font-bold text-red-400">₹{maxPrice}</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-sm">You Save</p>
                <p className="text-2xl font-bold text-yellow-400">₹{savings}</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-sm">Average Price</p>
                <p className="text-2xl font-bold text-blue-400">₹{averagePrice}</p>
              </div>
            </div>

            {/* Price Comparison */}
            <div className="mb-10">
              <h2 className="text-3xl font-bold mb-6">💰 Price Comparison</h2>
              <div className="space-y-3">
                {sortedPrices.map((item, index) => (
                  <div
                    key={item.site}
                    className={`p-6 rounded-2xl flex justify-between items-center transition border ${
                      item.price === minPrice
                        ? 'bg-green-500/20 border-green-500/50'
                        : item.price === maxPrice
                        ? 'bg-red-500/10 border-red-500/30'
                        : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{item.icon}</div>
                      <div>
                        <h3 className="text-2xl font-bold">{item.site}</h3>
                        <p className="text-sm text-gray-400">
                          {item.price === minPrice && '✅ Lowest Price'}
                          {item.price === maxPrice && '❌ Highest Price'}
                          {item.price !== minPrice && item.price !== maxPrice && '✓ Available'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-yellow-400">₹{item.price}</div>
                      {item.price !== minPrice && (
                        <p className="text-sm text-gray-400 mt-1">+₹{item.price - minPrice}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Savings Info */}
            <div className="bg-yellow-400/20 border-2 border-yellow-400/50 rounded-2xl p-6 mb-10">
              <h3 className="text-2xl font-bold text-yellow-400 mb-2">💡 Smart Recommendation</h3>
              <p className="text-lg text-gray-300">
                Buy <span className="font-bold text-green-400">{sortedPrices[0].site}</span> at{' '}
                <span className="font-bold text-yellow-400">₹{minPrice}</span> and save{' '}
                <span className="font-bold text-green-400">₹{savings}</span> compared to the most expensive
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <a
                href={sortedPrices[0].link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-yellow-400 text-black py-4 rounded-2xl font-bold text-lg hover:bg-yellow-300 transition"
              >
                🛍️ Buy Now on {sortedPrices[0].site}
              </a>
              <button
                onClick={() => navigate('/')}
                className="flex-1 bg-white/10 border border-white/20 text-white py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition"
              >
                ← Back to Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;