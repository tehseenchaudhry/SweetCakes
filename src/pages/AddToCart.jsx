import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrash, FaPlus, FaMinus, FaTimes } from 'react-icons/fa';
import { CakeContext } from '../context/CakeContext';
import { Link } from 'react-router-dom';

const AddToCart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useContext(CakeContext);
  
  // Fixed shipping price
  const shippingFee = 50;
  const finalTotal = cartTotal + shippingFee;

  return (
        <>
          <div
            className=" py-20 lg:px-36"
          >
              {/* Cart Content */}
              <div className="p-6 ">

                 <h2 className="text-2xl font-bold mb-5 text-[#4A2C2C]">Your Cart</h2>
                {cartItems.length === 0 ? (
                  <div className="text-center py-10">
                    <p className="text-gray-500 text-lg mb-6">Your cart is empty</p>
                    <Link to="/cakes" 
                      className="mt- bg-[#C4A484] text-[#4A2C2C] px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                ) : (
                  <>
                    {/* Cart Items */}
                    <div className="space-y-6">
  {cartItems.map((item) => (
    <div key={item.id} className="flex gap-5 pb-6 border-b border-gray-200 last:border-0">
      
      {/* Product Image */}
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-24 h-24 object-cover rounded-xl bg-gray-100 shadow-sm" 
      />
      
      {/* Product Details */}
      <div className="flex-1">
        {/* Top Row - Name and Quantity Controls */}
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-[#4A2C2C] text-lg hover:text-[#C4A484] transition line-clamp-2">
            {item.name}
          </h3>
          
          {/* Quantity Controls */}
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
            <button 
              onClick={() => updateQuantity(item.id, item.quantity - 1)} 
              className="w-8 h-8 bg-white rounded-lg flex items-center justify-center hover:bg-[#C4A484] hover:text-white transition shadow-sm"
            >
              <FaMinus size={12} />
            </button>
            <span className="w-8 text-center font-semibold text-[#4A2C2C]">
              {item.quantity}
            </span>
            <button 
              onClick={() => updateQuantity(item.id, item.quantity + 1)} 
              className="w-8 h-8 bg-white rounded-lg flex items-center justify-center hover:bg-[#C4A484] hover:text-white transition shadow-sm"
            >
              <FaPlus size={12} />
            </button>
          </div>
        </div>

        {/* Weight/Size */}
        <p className="text-sm text-gray-500 mt-1">
          {item.weight}
        </p>

        {/* Price and Remove Row */}
        <div className="flex justify-between items-center mt-3">
          <p className="font-bold text-[#C4A484] text-xl">
            ₹{item.price}
          </p>
          
          <button 
            onClick={() => removeFromCart(item.id)} 
            className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition group"
          >
            <FaTrash size={14} className="group-hover:scale-110 transition" />
            <span className="text-sm font-medium">Remove</span>
          </button>
        </div>
      </div>
    </div>
  ))}
</div>


                    <div className="grid grid-cols-1col-1 lg:grid-cols-2">
                     {/* left */}
                       <div className=""></div>

                      {/* right */}
                       {/* Cart Totals */}
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                      <h3 className="font-bold text-[#4A2C2C] text-xl mb-4">Cart Totals</h3>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center py-2 border-b border-gray-200">
                          <span className="text-gray-600">Subtotal</span>
                          <span className="font-semibold text-[#4A2C2C]">₹{cartTotal}</span>
                        </div>
                        
                        <div className="flex justify-between items-center py-2 border-b border-gray-200">
                          <span className="text-gray-600">Shipping Fee</span>
                          <span className="font-semibold text-[#4A2C2C]">₹{shippingFee}</span>
                        </div>
                        
                        <div className="flex justify-between items-center py-2">
                          <span className="font-bold text-[#4A2C2C] text-lg">Total</span>
                          <span className="font-bold text-[#C4A484] text-2xl">₹{finalTotal}</span>
                        </div>
                      </div>

                       {/* Checkout Button */}
                    <div className="flex justify-center">
  <button className="px-6 bg-[#C4A484] text-[#4A2C2C] py-4 rounded-lg font-bold text-sm hover:bg-opacity-90 transition mt-4">
    PROCEED TO CHECKOUT
  </button>
</div>
                    </div> 
                    </div>
                  </>
                )}
              </div>
            </div>
          
        </>
    
  );
};

export default AddToCart;