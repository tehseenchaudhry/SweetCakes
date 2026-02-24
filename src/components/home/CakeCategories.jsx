import { Link } from 'react-router-dom';

const CakeCategories = () => {
  const categories = [
    {
      name: "Birthday Cakes",
      image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400",
      price: "Starting Rs.999"
    },
    {
      name: "Wedding Cakes",
      image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400",
      price: "Starting Rs.4999"
    },
    {
      name: "Cupcakes",
      image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=400",
      price: "Starting Rs.499"
    },
    {
      name: "Anniversary",
      image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400",
      price: "Starting Rs.1499"
    },
    {
      name: "Kids Special",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX7W5SGUhP3LDfh_qtQnKKeu3Zu7iMLnMlUQ&s",
      price: "Starting Rs.1299"
    },
    {
      name: "Photo Cakes",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
      price: "Starting Rs.1799"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#FFF5E6] via-white to-[#FFF5E6]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          className="text-center mb-12"
          data-aos="zoom-in"
          data-aos-duration="800"
        >
          <span className="text-[#C4A484] font-semibold uppercase tracking-wider">Categories</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#4A2C2C]">
            Choose Your <span className="text-[#C4A484]">Favorite</span>
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={index * 100}
            >
              <Link to={`/cakes?category=${category.name.toLowerCase()}`}>
                <div className="relative h-96 rounded-3xl overflow-hidden">
                  {/* Background Image */}
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2C] via-[#4A2C2C]/50 to-transparent"></div>
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-0 group-hover:translate-y-[-10px] transition duration-300">
                    <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                    <p className="text-[#C4A484] font-semibold mb-4">{category.price}</p>
                    
                    {/* Explore Button - Hidden by default, shows on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition duration-300">
                      <span className="inline-flex items-center gap-2 text-white bg-[#C4A484] px-4 py-2 rounded-lg">
                        Explore Collection 
                        <span>→</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CakeCategories;