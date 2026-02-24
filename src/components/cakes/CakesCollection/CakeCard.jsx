import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const CakeCard = ({ cake }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/cake/${cake.id}`);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      whileHover={{ y: -5 }}
      onClick={handleClick}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={cake.image} 
          alt={cake.name}
          className="w-full h-full object-cover hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-[#4A2C2C]">{cake.name}</h3>
          <div className="text-right">
            <span className="font-bold text-[#C4A484]">Rs.{cake.price}</span>
            
          </div>
        </div>


        <div className="flex justify-between items-center">
          {/* Rating */}
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <FaStar 
                key={i} 
                size={12}
                className={i < Math.floor(cake.rating) ? "text-yellow-500" : "text-gray-300"} 
              />
            ))}
            <span className="text-xs text-gray-500 ml-1">({cake.reviews})</span>
          </div>

          {/* Flavor Tag */}
          <span className="text-xs bg-[#C4A484] text-white px-2 py-1 rounded">
            {cake.flavor}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default CakeCard;