import { FiHeart } from 'react-icons/fi';
import { FiHeart as FiHeartFilled } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToWishlist, isInWishlist } = useWishlist();
  const isFavorited = isInWishlist(product.id);

  const prices = [product.amazon, product.flipkart, product.croma, product.reliance];
  const minPrice = Math.min(...prices);

  let cheapest = '';
  if (minPrice === product.amazon) {
    cheapest = 'Amazon';
  } else if (minPrice === product.flipkart) {
    cheapest = 'Flipkart';
  } else if (minPrice === product.croma) {
    cheapest = 'Croma';
  } else {
    cheapest = 'Reliance';
  }

  const maxPrice = Math.max(...prices);
  const savings = maxPrice - minPrice;

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition duration-300 group">
      <div className="bg-white p-10 relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-64 w-full object-contain"
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-bold">
          {product.category}
        </div>
        {/* Wishlist Button */}
        <button
          onClick={() => addToWishlist(product)}
          className="absolute top-4 right-4 bg-black/50 backdrop-blur-xl p-3 rounded-full hover:bg-black/80 transition"
        >
          {isFavorited ? (
            <FiHeartFilled size={24} className="text-red-500" fill="currentColor" />
          ) : (
            <FiHeart size={24} className="text-white" />
          )}
        </button>
      </div>

      <div className="p-8">
        <h1 className="text-2xl font-bold group-hover:text-yellow-400 transition">
          {product.name}
        </h1>

        {/* Price Table */}
        <div className="mt-8 space-y-3">
          <div className={`flex justify-between p-4 rounded-xl transition ${
            minPrice === product.amazon ? 'bg-green-500/20 border border-green-500/50' : 'bg-black/30'
          }`}>
            <span className="flex items-center gap-2">
              <span className="text-lg">🛒</span> Amazon
            </span>
            <span className="font-bold text-yellow-400">₹{product.amazon}</span>
          </div>

          <div className={`flex justify-between p-4 rounded-xl transition ${
            minPrice === product.flipkart ? 'bg-green-500/20 border border-green-500/50' : 'bg-black/30'
          }`}>
            <span className="flex items-center gap-2">
              <span className="text-lg">📦</span> Flipkart
            </span>
            <span className="font-bold text-yellow-400">₹{product.flipkart}</span>
          </div>

          <div className={`flex justify-between p-4 rounded-xl transition ${
            minPrice === product.croma ? 'bg-green-500/20 border border-green-500/50' : 'bg-black/30'
          }`}>
            <span className="flex items-center gap-2">
              <span className="text-lg">🎯</span> Croma
            </span>
            <span className="font-bold text-yellow-400">₹{product.croma}</span>
          </div>

          <div className={`flex justify-between p-4 rounded-xl transition ${
            minPrice === product.reliance ? 'bg-green-500/20 border border-green-500/50' : 'bg-black/30'
          }`}>
            <span className="flex items-center gap-2">
              <span className="text-lg">🏪</span> Reliance
            </span>
            <span className="font-bold text-yellow-400">₹{product.reliance}</span>
          </div>
        </div>

        {/* Cheapest Deal */}
        <div className="bg-green-500/20 border border-green-500/50 p-5 rounded-2xl mt-8">
          <h2 className="text-green-400 text-lg font-bold">🏆 Best Deal on {cheapest}</h2>
          <p className="mt-2 text-gray-300 text-sm">Lowest: ₹{minPrice} | Save ₹{savings}</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            onClick={() => navigate(`/product/${product.id}`)}
            className="flex-1 bg-yellow-400 text-black py-3 rounded-2xl font-bold hover:bg-yellow-300 transition"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;