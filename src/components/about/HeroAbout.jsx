import { FiHome, FiAward, FiClock, FiHeart } from "react-icons/fi";
import { Link } from "react-router-dom";

const AboutHero = () => {
  return (
    <section>
     

        {/* HERO SECTION */}
        <div className="relative w-full">
          
          {/* Image */}
          <div className="relative h-[80vh] lg:h-[100vh] w-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=1200"
              alt="About bakery"
              className="w-full h-full object-cover"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#4A2C2C] via-[#4A2C2C]/70 to-transparent"></div>
            
            {/* Content - Center */}
            <div className="absolute inset-0 flex items-center justify-center px-4 pt-16">
              <div className="text-center max-w-3xl">
                
                {/* Badge */}
                <div 
                  className="inline-block bg-[#C4A484] text-[#FFF5E6] px-4 py-2 rounded-full text-sm font-medium mb-4"
                  data-aos="fade-down"
                  data-aos-duration="800"
                >
                  ✦ Welcome to Our Bakery ✦
                </div>

                {/* Heading */}
                <h1 
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#FFF5E6] mb-4 leading-tight"
                  data-aos="zoom-in"
                  data-aos-duration="1000"
                  data-aos-delay="200"
                >
                  Crafting Sweet Moments <br />
                  <span className="text-[#C4A484]">With Love & Passion</span>
                </h1>

                {/* Description */}
                <p 
                  className="text-[#FFF5E6]/90 text-lg mb-6"
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay="400"
                >
                  Every cake tells a story of love, passion, and premium ingredients.
                  We design desserts that make your celebrations unforgettable.
                </p>

                {/* Button */}
                <div
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay="600"
                >
                  <Link
                    to="/cakes"
                    className="inline-block bg-[#C4A484] hover:bg-[#4A2C2C] text-[#FFF5E6] px-6 py-3 rounded-lg font-medium transition"
                  >
                    Explore Our Cakes
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
};

export default AboutHero;