import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const featuredCakes = [
  {
    id: 1,
    name: "Chocolate Truffle",
    description: "Rich chocolate cake with ganache filling and chocolate shavings",
    price: 1500,
    rating: 4.5,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Best Seller",
  },
  {
    id: 2,
    name: "Red Velvet",
    description: "Classic red velvet with cream cheese frosting and walnut crunch",
    price: 1600,
    rating: 4.8,
    reviews: 256,
    image: " https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400",  
    category: "Premium",
  },
  {
    id: 3,
    name: "Black Forest",
    description: "German chocolate cake with cherries and fresh cream layers",
    price: 1400,
    rating: 4.6,
    reviews: 192,
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400",
    category: "Special",
  },
  {
    id: 4,
    name: "Butterscotch",
    description: "Caramel crunch with butterscotch chips and vanilla sponge",
    price: 1300,
    rating: 4.4,
    reviews: 84,
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400",
    category: "New",
  }
];

const FeaturedCakes = () => {
  return (
    <section className="py-16 bg-[#FFF5E6]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div 
          className="text-center mb-12"
          data-aos="fade-down"
          data-aos-duration="800"
        >
          <div className="flex justify-center items-center gap-4 mb-4">
            <div className="h-0.5 w-12 bg-[#C4A484]"></div>
            <span className="text-[#C4A484] font-semibold uppercase tracking-wider text-sm">
              Best Sellers
            </span>
            <div className="h-0.5 w-12 bg-[#C4A484]"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#4A2C2C]">
            Our <span className="text-[#C4A484] relative">
              Featured Cakes
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 5" preserveAspectRatio="none">
                <path d="M0,0 Q25,5 50,3 T100,0" stroke="#C4A484" strokeWidth="2" fill="none"/>
              </svg>
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handcrafted with love using the finest ingredients
          </p>
        </div>

        {/* Cakes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCakes.map((cake, index) => (
            <div
              key={cake.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={index * 100}
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={cake.image} 
                  alt={cake.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                
                {/* Category Badge */}
                <span className="absolute top-3 left-3 bg-[#C4A484] text-[#4A2C2C] text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                  {cake.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Name and Price */}
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-bold text-[#4A2C2C] group-hover:text-[#C4A484] transition">
                    {cake.name}
                  </h3>
                  <span className="text-xl font-bold text-[#C4A484]">Rs.{cake.price}</span>
                </div>
                
                {/* Description */}
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {cake.description}
                </p>
                
                {/* Reviews */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        size={12}
                        className={i < Math.floor(cake.rating) ? "text-yellow-500" : "text-gray-300"} 
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">{cake.reviews} reviews</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div 
          className="text-center mt-12"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="400"
        >
          <Link 
            to="/cakes" 
            className="inline-block bg-[#4A2C2C] text-[#FFF5E6] px-8 py-3 text-lg font-semibold hover:bg-[#C4A484] rounded-xl transition duration-300"
          >
            View All Cakes 
            <span className="ml-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCakes;