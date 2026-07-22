import Link from 'next/link';
import { useState } from 'react';
import axios from 'axios';

export default function ProductCard({ product }) {
  const [isLoading, setIsLoading] = useState(false);

  const addToCart = async () => {
    try {
      setIsLoading(true);
      const userId = localStorage.getItem('userId') || 'guest';
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/cart/${userId}`,
        {
          productId: product._id,
          quantity: 1,
          price: product.price,
        }
      );
      alert('Product added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add product to cart');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
          <span className="text-gray-400">No Image</span>
        </div>
      )}

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 truncate">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>

        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
          <span className="text-sm text-gray-500">Stock: {product.stock}</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={addToCart}
            disabled={isLoading || product.stock === 0}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {isLoading ? 'Adding...' : 'Add to Cart'}
          </button>
          <Link
            href={`/products/${product._id}`}
            className="flex-1 border border-blue-600 text-blue-600 py-2 rounded-lg text-center hover:bg-blue-50"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
