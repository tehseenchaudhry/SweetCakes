import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Hero = () => {
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
      title: "Delicious Cakes",
      subtitle: "Custom cakes for every occasion. Fresh ingredients, beautiful designs, and unforgettable taste.",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=800",
      title: "Birthday Special",
      subtitle: "Make your birthday unforgettable with our customized theme cakes. Design your own cake!",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800",
      title: "Wedding Cakes",
      subtitle: "Multi-tiered wedding cakes that will be the centerpiece of your special day.",
    },
  ];

  return (
    <section className="bg-[#FFDAB9]">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper rounded-lg overflow-hidden"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-[80vh] lg:h-[100vh]">
              {/* Image with AOS */}
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover rounded-lg"
              />
              
              {/* Content with AOS */}
              <div 
                className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-center px-6 md:px-12"
              >
                <h2 
                  className="text-3xl md:text-5xl font-bold text-[#FFF5E6] mb-4 drop-shadow-lg"
                  data-aos="fade-down"
                  data-aos-duration="800"
                  data-aos-delay="400"
                >
                  {slide.title}
                </h2>
                <p 
                  className="text-base md:text-xl text-[#FFF5E6]/90 max-w-2xl drop-shadow-md"
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay="600"
                >
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;