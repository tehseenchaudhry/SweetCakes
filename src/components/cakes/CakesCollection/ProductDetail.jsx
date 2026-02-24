import React, { useContext, useState, useEffect } from 'react';
import { FaStar, FaShoppingCart, FaHeart, FaArrowLeft, FaRegHeart } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import { CakeContext } from '../../../context/CakeContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const { allCakes, selectedWeight, setSelectedWeight, quantity, addToCart, isInWishlist, addToWishlist } = useContext(CakeContext);
  
  const cake = allCakes.find(c => c.id === parseInt(id));
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const availableWeights = ['2.2 lbs', '4.4 lbs', '5.5 lbs', '6.6 lbs'];

  const handleAddToCart = () => {
    if (!selectedWeight) {
      toast.warning('Please select a weight first!', {
        position: "top-right",
        autoClose: 2000,
        style: { marginTop: '30px' }
      });
      return;
    }
    
    addToCart(cake, selectedWeight, quantity || 1);
    
    toast.success(`🎉 ${cake.name} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      icon: "🍰",
      style: { marginTop: '30px' }
    });
  };

  const handleWishlistClick = () => {
    addToWishlist(cake);
  };

  return (
    <div className="min-h-screen bg-[#FFF5E6] py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Back Button */}
        <div data-aos="fade-right" data-aos-duration="600">
          <button 
            onClick={() => navigate('/cakes')}
            className="flex items-center gap-2 text-[#4A2C2C]/90 hover:text-[#C4A484] mb-6 transition mt-17"
          >
            <FaArrowLeft /> Back to Cakes
          </button>
        </div>
        
        {/* Main Product Card */}
        <div 
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <div className="flex flex-col md:flex-row">
            
            {/* LEFT SIDE - IMAGE */}
            <div 
              className="md:w-1/2 p-6 bg-gradient-to-br from-[#FFF5E6] to-white relative"
              data-aos="zoom-in"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              <img 
                src={cake?.image} 
                alt={cake?.name}
                className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
              />
              
              {/* Wishlist Heart Icon */}
              <button
                onClick={handleWishlistClick}
                className="absolute top-8 right-8 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition"
              >
                {isInWishlist(cake?.id) ? (
                  <FaHeart className="text-red-500 text-2xl" />
                ) : (
                  <FaRegHeart className="text-gray-600 text-2xl" />
                )}
              </button>
            </div>

            {/* RIGHT SIDE - DETAILS */}
            <div className="md:w-1/2 p-8">
              {/* Cake Name */}
              <h1 
                className="text-3xl md:text-4xl font-bold text-[#4A2C2C]/90 mb-4"
                data-aos="fade-left"
                data-aos-duration="600"
                data-aos-delay="200"
              >
                {cake?.name}
              </h1>

              {/* Price Section */}
              <div 
                className="mb-4"
                data-aos="fade-left"
                data-aos-duration="600"
                data-aos-delay="250"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-bold text-[#C4A484]">
                    Rs.{cake?.price}
                  </span>
                  {cake?.originalPrice && (
                    <span className="text-xl text-gray-400 line-through">
                      Rs.{cake?.originalPrice}
                    </span>
                  )}
                </div>
              </div>

              {/* Rating */}
              <div 
                className="flex items-center gap-2 mb-6"
                data-aos="fade-left"
                data-aos-duration="600"
                data-aos-delay="300"
              >
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FaStar 
                      key={i}
                      className={i < Math.floor(cake?.rating) ? "text-yellow-500" : "text-gray-300"}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  ({cake?.reviews} reviews)
                </span>
              </div>

              {/* Weight Selection */}
              <div 
                className="mb-6"
                data-aos="fade-left"
                data-aos-duration="600"
                data-aos-delay="350"
              >
                <h3 className="font-semibold text-[#4A2C2C]/90 mb-3">Select Weight:</h3>
                <div className="flex flex-wrap gap-3">
                  {availableWeights.map(weight => (
                    <button
                      key={weight}
                      onClick={() => setSelectedWeight(weight)}
                      className={`px-4 py-2 rounded-lg border-2 transition ${
                        selectedWeight === weight
                          ? 'border-[#C4A484] bg-[#C4A484] text-white'
                          : 'border-gray-200 hover:border-[#C4A484] text-gray-700'
                      }`}
                    >
                      {weight}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flavor & Occasion */}
              <div 
                className="grid grid-cols-2 gap-4 mb-6"
                data-aos="fade-left"
                data-aos-duration="600"
                data-aos-delay="400"
              >
                <div className="bg-gray-50 p-3 rounded-lg border border-[#C4A484]">
                  <span className="text-sm text-gray-500">Flavor</span>
                  <p className="font-semibold text-[#4A2C2C]">{cake?.flavor}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg border border-[#C4A484]">
                  <span className="text-sm text-gray-500">Occasion</span>
                  <p className="font-semibold text-[#4A2C2C]">{cake?.occasion}</p>
                </div>
              </div>

              {/* Description */}
              <div 
                className="mb-6"
                data-aos="fade-left"
                data-aos-duration="600"
                data-aos-delay="450"
              >
                <h3 className="font-semibold text-[#4A2C2C]/90 mb-2">Description:</h3>
                <p className="text-gray-600">{cake?.description}</p>
              </div>              
              
              {/* Add to Cart Button */}
              <div
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay="500"
              >
                <button
                  onClick={handleAddToCart}
                  disabled={!selectedWeight}
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 ${
                    selectedWeight 
                      ? 'bg-[#C4A484] text-[#4A2C2C]/90 hover:bg-opacity-90 cursor-pointer' 
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <FaShoppingCart />
                  {selectedWeight ? 'ADD TO CART' : 'SELECT WEIGHT FIRST'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;