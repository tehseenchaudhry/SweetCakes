import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaTrash, FaShoppingCart } from 'react-icons/fa';
import { CakeContext } from '../context/CakeContext';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlistItems, removeFromWishlist, addToCart } = useContext(CakeContext);

  const handleAddToCart = (cake) => {
    addToCart(cake, cake.weight, 1);
    // Optional: Remove from wishlist after adding to cart
    // removeFromWishlist(cake.id);
  };

  return (
    <div className="min-h-screen bg-[#FFF5E6] py-20">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#4A2C2C] ">My Wishlist</h1>
          <span className="text-gray-600">{wishlistItems.length} items</span>
        </div>

        {wishlistItems.length === 0 ? (
          // Empty Wishlist
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-[#4A2C2C] mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-6">Save your favorite cakes here!</p>
            <Link 
              to="/cakes" 
              className="inline-block bg-[#C4A484] text-[#4A2C2C] px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition"
            >
              Browse Cakes
            </Link>
          </div>
        ) : (
          // Wishlist Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map(cake => (
              <div key={cake.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                {/* Image */}
                <div 
                  onClick={() => navigate(`/cake/${cake.id}`)}
                  className="cursor-pointer"
                >
                  <img 
                    src={cake.image} 
                    alt={cake.name} 
                    className="w-full h-48 object-cover hover:scale-105 transition duration-300"
                  />
                </div>
                
                {/* Content */}
                <div className="p-4">
                  <h3 
                    onClick={() => navigate(`/cake/${cake.id}`)}
                    className="font-semibold text-[#4A2C2C] mb-2 cursor-pointer hover:text-[#C4A484]"
                  >
                    {cake.name}
                  </h3>
                  
                  <p className="text-sm text-gray-500 mb-2">{cake.weight}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-[#C4A484]">₹{cake.price}</span>
                    {cake.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">₹{cake.originalPrice}</span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(cake)}
                      className="flex-1 bg-[#C4A484] text-[#4A2C2C] py-2 rounded-lg font-semibold text-sm hover:bg-opacity-90 transition flex items-center justify-center gap-1"
                    >
                      <FaShoppingCart size={12} />
                      Add to Cart
                    </button>
                    
                    <button
                      onClick={() => removeFromWishlist(cake.id)}
                      className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
                      title="Remove from wishlist"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;