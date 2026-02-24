import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Khan",
      role: "Founder & Master Baker",
      experience: "15+ years",
      image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400",
      social: {
        facebook: "#",
        instagram: "#",
        twitter: "#",
        linkedin: "#"
      },
      quote: "Baking is my passion, and I put my heart into every cake.",
      specialty: "Wedding Cakes"
    },
    {
      id: 2,
      name: "Ahmed Raza",
      role: "Head Pastry Chef",
      experience: "12+ years",
      image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400",
      social: {
        facebook: "#",
        instagram: "#",
        twitter: "#",
        linkedin: "#"
      },
      quote: "Creating art that you can eat is the best feeling.",
      specialty: "French Pastries"
    },
    {
      id: 3,
      name: "Fatima Ali",
      role: "Cake Designer",
      experience: "8+ years",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400",
      social: {
        facebook: "#",
        instagram: "#",
        twitter: "#",
        linkedin: "#"
      },
      quote: "Every cake tells a unique story through design.",
      specialty: "Custom Designs"
    },
    {
      id: 4,
      name: "Usman Malik",
      role: "Production Manager",
      experience: "10+ years",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
      social: {
        facebook: "#",
        instagram: "#",
        twitter: "#",
        linkedin: "#"
      },
      quote: "Quality and consistency are our top priorities.",
      specialty: "Quality Control"
    }
  ];

  return (
    <section className="py-20 bg-[#FFF5E6]">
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
              Our Experts
            </span>
            <div className="h-0.5 w-12 bg-[#C4A484]"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[#4A2C2C] mb-4">
            Meet Our <span className="text-[#C4A484]">Talented Team</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            The passionate people behind your favorite cakes, working tirelessly to make your celebrations special
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="group relative"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay={index * 100}
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                  
                  {/* Overlay with Social Icons */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2C] via-[#4A2C2C]/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end justify-center pb-6">
                    <div className="flex gap-3">
                      <a href={member.social.facebook} className="bg-white w-10 h-10 rounded-full flex items-center justify-center text-[#4A2C2C] hover:bg-[#C4A484] hover:text-white transition duration-300">
                        <FaFacebookF size={16} />
                      </a>
                      <a href={member.social.instagram} className="bg-white w-10 h-10 rounded-full flex items-center justify-center text-[#4A2C2C] hover:bg-[#C4A484] hover:text-white transition duration-300">
                        <FaInstagram size={16} />
                      </a>
                      <a href={member.social.twitter} className="bg-white w-10 h-10 rounded-full flex items-center justify-center text-[#4A2C2C] hover:bg-[#C4A484] hover:text-white transition duration-300">
                        <FaTwitter size={16} />
                      </a>
                    </div>
                  </div>

                  {/* Experience Badge */}
                  <div className="absolute top-4 right-4 bg-[#C4A484] text-[#4A2C2C] px-3 py-1 rounded-full text-sm font-semibold">
                    {member.experience}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#4A2C2C] mb-1">{member.name}</h3>
                  <p className="text-[#C4A484] font-semibold text-sm mb-2">{member.role}</p>
                  
                  {/* Specialty Tag */}
                  <div className="inline-block bg-[#FFF5E6] px-3 py-1 rounded-full text-xs text-[#4A2C2C] mb-3">
                    🎂 {member.specialty}
                  </div>
                  
                  {/* Quote */}
                  <p className="text-sm text-gray-600 italic">"{member.quote}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;