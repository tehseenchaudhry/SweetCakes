import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const HeroCake = () => {
  return (
    <section className="relative pt-32 pb-16 bg-gradient-to-r from-[#FFF5E6] to-white overflow-hidden">
      
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#C4A484] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-[#4A2C2C] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 bg-[#C4A484]/20 px-4 py-2 rounded-full mb-6"
            data-aos="fade-down"
            data-aos-duration="800"
          >
            <span className="w-2 h-2 bg-[#C4A484] rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-[#4A2C2C]">Premium Quality Cakes</span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#4A2C2C] mb-6"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="100"
          >
            Discover Our
            <span className="block text-[#C4A484]">Delicious Collection</span>
          </h1>

          {/* Description */}
          <p
            className="text-gray-600 text-lg max-w-2xl mx-auto mb-8"
            data-aos="zoom-in"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            Explore our wide range of handcrafted cakes made with love and the finest ingredients for every special occasion
          </p>

          {/* CTA Button */}
          <div
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300"
          >
            <Link
              to="#cakes-collection"
              className="inline-flex items-center gap-2 bg-[#4A2C2C] text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition group"
            >
              Browse Collection
              <FaArrowRight className="group-hover:translate-x-1 transition" />
            </Link>
          </div>

          {/* Floating Elements  */}
          <div
            className="absolute left-10 top-40 w-20 h-20 bg-[#C4A484]/20 rounded-full hidden lg:block animate-float"
          />
          
          <div
            className="absolute right-10 bottom-40 w-32 h-32 bg-[#4A2C2C]/10 rounded-full hidden lg:block animate-float-slow"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroCake;