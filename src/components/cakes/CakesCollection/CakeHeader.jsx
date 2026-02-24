import React, { useContext } from 'react';
import { FaSearch } from 'react-icons/fa';
import { CakeContext } from '../../../context/CakeContext';


const CakeHeader = () => {
  const { searchTerm, setSearchTerm } = useContext(CakeContext);

  return (
    <>
      {/* Heading */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-4 mb-4">
          <div className="h-0.5 w-12 bg-[#C4A484]"></div>
          <span className="text-[#C4A484] font-semibold uppercase tracking-wider text-sm">
            Choose Your Favorite
          </span>
          <div className="h-0.5 w-12 bg-[#C4A484]"></div>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold text-[#4A2C2C] mb-4">
          Delicious <span className="text-[#C4A484]">Cakes</span>
        </h2>
        
        <p className="text-gray-600 max-w-2xl mx-auto">
          Handcrafted with love using the finest ingredients for every special occasion
        </p>
      </div>
      
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-2xl mx-auto">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search cakes by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-2 focus:ring-[#C4A484]/20 transition shadow-sm"
          />
        </div>
      </div>
    </>
  );
};

export default CakeHeader;