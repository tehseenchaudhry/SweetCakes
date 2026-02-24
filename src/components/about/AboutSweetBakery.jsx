import React from 'react'

const AboutSweetBakery = () => {
  return (
    <>
     {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4  pt-20 bg-[#FFF5E6] overflow-x-hidden">
          <div className="grid md:grid-cols-2 gap-10 items-center pb-6">
            
            {/* Left Content */}
            <div
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#4A2C2C] mb-6">
                About Our <span className="text-[#C4A484]">Sweet Bakery</span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We create delicious and beautiful cakes for every celebration.
                Our mission is to bring happiness to your special moments with
                fresh ingredients, unique designs, and unforgettable taste.
              </p>

              <p className="text-gray-500 leading-relaxed">
                From birthdays to weddings, every cake is crafted with love and
                attention to detail. We believe every celebration deserves something sweet.
              </p>
            </div>

            {/* Right Side - Image */}
            <div
              data-aos="fade-left"
              data-aos-duration="800"
              data-aos-delay="200"
              className="relative"
            >
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full bg-[#C4A484] rounded-2xl"></div>
                <div className="relative z-10">
                  <img
                    src="https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=800"
                    alt="Cake Display"
                    className="w-full h-[320px] object-cover rounded-2xl shadow-xl"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-[#FFF5E6] px-4 py-3 rounded-lg shadow-lg">
                    <p className="text-[#4A2C2C] font-bold">✨ Since 2020</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default AboutSweetBakery