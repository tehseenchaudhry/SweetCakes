import { FaEye, FaBullseye } from 'react-icons/fa';

const Vision = () => {
  const visionMission = [
    {
      type: "vision",
      icon: <FaEye className="text-4xl" />,
      title: "Our Vision",
      description: "To be the most loved and trusted bakery that brings joy to every celebration with creative, delicious, and beautifully crafted cakes.",
      points: [
        "Become a household name for quality cakes",
        "Expand to 10+ cities by 2026",
        "Set new standards in cake artistry"
      ]
    },
    {
      type: "mission",
      icon: <FaBullseye className="text-4xl" />,
      title: "Our Mission",
      description: "To create memorable experiences through exceptional cakes made with love, using the finest ingredients and innovative designs.",
      points: [
        "100% customer satisfaction guaranteed",
        "Use only fresh & premium ingredients",
        "Innovate with new flavors & designs"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div
          className="text-center mb-16"
          data-aos="fade-down"
          data-aos-duration="800"
        >
          <div className="flex justify-center items-center gap-4 mb-4">
            <div className="h-0.5 w-12 bg-[#C4A484]"></div>
            <span className="text-[#C4A484] font-semibold uppercase tracking-wider text-sm">
              What Drives Us
            </span>
            <div className="h-0.5 w-12 bg-[#C4A484]"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[#4A2C2C] mb-4">
            Our Vision & <span className="text-[#C4A484]">Mission</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            The principles that guide us in creating the perfect cake for your special moments
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8 pb-20 overflow-hidden">
          {visionMission.map((item, index) => (
            <div
              key={index}
              className="bg-[#FFF5E6] p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500  group"
              data-aos={index === 0 ? "fade-right" : "fade-left"}
              data-aos-duration="800"
              data-aos-delay={index * 200}
            >
              {/* Icon */}
              <div className="bg-[#C4A484] w-20 h-20 rounded-full flex items-center justify-center mb-6 text-[#4A2C2C] group-hover:scale-110 transition duration-500">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#4A2C2C] mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {item.description}
              </p>

              {/* Points */}
              <ul className="space-y-3">
                {item.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#C4A484] mt-1">•</span>
                    <span className="text-gray-600">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Decorative Line */}
              <div className="mt-6 h-1 w-20 bg-[#C4A484] rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vision;