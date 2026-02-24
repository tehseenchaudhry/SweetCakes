import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FaFilter } from 'react-icons/fa';
import { CakeContext } from '../../../context/CakeContext';


const CakeFilters = () => {
  const {
    selectedOccasion,
    setSelectedOccasion,
    selectedFlavor,
    setSelectedFlavor,
    sortBy,
    setSortBy,
    showMobileFilters,
    setShowMobileFilters,
    occasions,
    flavors,
    totalCakes
  } = useContext(CakeContext);

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="w-full bg-[#4A2C2C] text-white px-4 py-3 rounded-xl flex items-center justify-center gap-2"
        >
          <FaFilter />
          {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      {/* Filters Sidebar */}
      <motion.div 
        className={`lg:w-1/4 ${!showMobileFilters && 'hidden lg:block'}`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-[#4A2C2C]">Filters</h3>
            <span className="text-sm text-gray-500">{totalCakes} products</span>
          </div>

          {/* Occasion Filter */}
          <div className="mb-6 border-b border-gray-100 pb-6">
            <h4 className="font-semibold text-[#4A2C2C] mb-3">Occasion</h4>
            <div className="space-y-2">
              {occasions.map(occasion => (
                <label key={occasion} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="occasion"
                    value={occasion}
                    checked={selectedOccasion === occasion}
                    onChange={(e) => setSelectedOccasion(e.target.value)}
                    className="w-4 h-4 accent-[#C4A484]"
                  />
                  <span className={`text-sm ${selectedOccasion === occasion ? 'text-[#C4A484] font-medium' : 'text-gray-600'}`}>
                    {occasion}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Flavor Filter */}
          <div className="mb-6 border-b border-gray-100 pb-6">
            <h4 className="font-semibold text-[#4A2C2C] mb-3">Flavor</h4>
            <div className="space-y-2">
              {flavors.map(flavor => (
                <label key={flavor} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="flavor"
                    value={flavor}
                    checked={selectedFlavor === flavor}
                    onChange={(e) => setSelectedFlavor(e.target.value)}
                    className="w-4 h-4 accent-[#C4A484]"
                  />
                  <span className={`text-sm ${selectedFlavor === flavor ? 'text-[#C4A484] font-medium' : 'text-gray-600'}`}>
                    {flavor}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Sort By Price */}
          <div className="mb-6">
            <h4 className="font-semibold text-[#4A2C2C] mb-3">Sort By Price</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="sort"
                  value="featured"
                  checked={sortBy === 'featured'}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-4 h-4 accent-[#C4A484]"
                />
                <span className={`text-sm ${sortBy === 'featured' ? 'text-[#C4A484] font-medium' : 'text-gray-600'}`}>
                  Featured
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="sort"
                  value="price-low"
                  checked={sortBy === 'price-low'}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-4 h-4 accent-[#C4A484]"
                />
                <span className={`text-sm ${sortBy === 'price-low' ? 'text-[#C4A484] font-medium' : 'text-gray-600'}`}>
                  Price: Low to High
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="sort"
                  value="price-high"
                  checked={sortBy === 'price-high'}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-4 h-4 accent-[#C4A484]"
                />
                <span className={`text-sm ${sortBy === 'price-high' ? 'text-[#C4A484] font-medium' : 'text-gray-600'}`}>
                  Price: High to Low
                </span>
              </label>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default CakeFilters;