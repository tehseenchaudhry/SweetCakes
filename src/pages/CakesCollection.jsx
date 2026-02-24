import React, { useContext } from 'react';
import { CakeContext } from '../context/CakeContext';
import CakeHeader from '../components/cakes/CakesCollection/CakeHeader';
import CakeFilters from '../components/cakes/CakesCollection/CakeFilters';
import CakeCard from '../components/cakes/CakesCollection/CakeCard';

const CakesCollection = () => {
  // 🔥 Direct useContext
  const { filteredCakes } = useContext(CakeContext);

  return (
    <section id='cakes-collection' className="py-12 bg-[#FFF5E6] min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Header with Search */}
        <CakeHeader />

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <CakeFilters />

          {/* Cakes Grid */}
          <div className="lg:w-3/4">
            {/* Results Count */}
            <div className="mb-6">
              <p className="text-gray-600">
                Showing <span className="font-bold text-[#4A2C2C]">{filteredCakes.length}</span> cakes
              </p>
            </div>

            {/* Cakes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCakes.map((cake) => (
                <CakeCard key={cake.id} cake={cake} />
              ))}
            </div>

            {/* No Results */}
            {filteredCakes.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-500 text-lg">No cakes found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CakesCollection;