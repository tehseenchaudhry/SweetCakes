import { motion } from 'framer-motion';
import { FaLeaf, FaTruck, FaHeart, FaClock, FaAward, FaSmile } from 'react-icons/fa';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaLeaf className="text-3xl" />,
      title: "Fresh Ingredients",
      description: "We use only the freshest and highest quality ingredients"
    },
    {
      icon: <FaTruck className="text-3xl" />,
      title: "Free Delivery",
      description: "Free delivery within 5km radius on orders above ₹500"
    },
    {
      icon: <FaHeart className="text-3xl" />,
      title: "Made with Love",
      description: "Each cake is baked with love and care by our expert bakers"
    },
    {
      icon: <FaClock className="text-3xl" />,
      title: "On Time Delivery",
      description: "Guaranteed delivery at your scheduled time"
    },
    {
      icon: <FaAward className="text-3xl" />,
      title: "Premium Quality",
      description: "Award-winning recipes and premium ingredients"
    },
    {
      icon: <FaSmile className="text-3xl" />,
      title: "100% Satisfaction",
      description: "Love it or we'll replace it - guaranteed!"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
    <div
  className="text-center mb-12"
  data-aos="zoom-in"
  data-aos-duration="800"
  data-aos-delay="50"
>
  <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#4A2C2C]">
    Why <span className="text-[#C4A484]">Choose</span> Us?
  </h2>
  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
    We're not just bakers, we're artists who create edible masterpieces
  </p>
</div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#FFF5E6] p-8 rounded-2xl text-center group hover:shadow-xl transition"
            >
              <div className="bg-[#C4A484] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-[#4A2C2C] group-hover:bg-[#4A2C2C] group-hover:text-[#FFF5E6] transition">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#4A2C2C]">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;