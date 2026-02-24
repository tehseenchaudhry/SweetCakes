import { FaMapMarkerAlt, FaPhone, FaClock, FaEnvelope, FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#C4A484] text-[#4A2C2C] py-12">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Main Grid */}
        <div className="grid md:grid-cols-4 gap-8">
          
          {/* About / Logo */}
          <div 
            className="flex flex-col gap-4"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            <img src="/logo.png" alt="Logo" className='h-14 w-28' />
            <p className="text-[#FFF5E6] leading-relaxed">
              Making your celebrations sweeter since 2020.
            </p>

            {/* Social Media Icons */}
            <div className="flex gap-3">
              <a 
                href="#" 
                className="p-2 border border-[#4A2C2C] hover:scale-105 rounded-full hover:bg-[#FFF5E6]/40 hover:text-[#4A2C2C] transition"
                data-aos="zoom-in"
                data-aos-duration="600"
                data-aos-delay="200"
              >
                <FaFacebookF />
              </a>
              <a 
                href="#" 
                className="p-2 border border-[#4A2C2C] hover:scale-105 rounded-full hover:bg-[#FFF5E6]/40 hover:text-[#4A2C2C] transition"
                data-aos="zoom-in"
                data-aos-duration="600"
                data-aos-delay="300"
              >
                <FaInstagram />
              </a>
              <a 
                href="#" 
                className="p-2 border border-[#4A2C2C] hover:scale-110 rounded-full hover:bg-[#FFF5E6]/40 hover:text-[#4A2C2C] transition"
                data-aos="zoom-in"
                data-aos-duration="600"
                data-aos-delay="400"
              >
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div 
            className="flex flex-col gap-3"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-[#FFF5E6] leading-relaxed">
              <li 
                data-aos="fade-right" 
                data-aos-duration="600" 
                data-aos-delay="100"
              >
                <Link to="/" className="hover:text-[#4A2C2C] transition">Home</Link>
              </li>
              <li 
                data-aos="fade-right" 
                data-aos-duration="600" 
                data-aos-delay="200"
              >
                <Link to="/cakes" className="hover:text-[#4A2C2C] transition">Cakes</Link>
              </li>
              <li 
                data-aos="fade-right" 
                data-aos-duration="600" 
                data-aos-delay="300"
              >
                <Link to="/about" className="hover:text-[#4A2C2C] transition">About</Link>
              </li>
              <li 
                data-aos="fade-right" 
                data-aos-duration="600" 
                data-aos-delay="400"
              >
                <Link to="/contact" className="hover:text-[#4A2C2C] transition">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div 
            className="flex flex-col gap-3"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
          >
            <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
              Contact Us
            </h4>
            <ul className="space-y-2 text-[#FFF5E6] leading-relaxed">
              <li className="flex items-center gap-2">
                <FaPhone className='text-[#4A2C2C]'/> +92 300 1234567
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className='text-[#4A2C2C]'/> info@sweetcakes.com
              </li>
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt className='text-[#4A2C2C]'/> 123 Bakery Street
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div 
            className="flex flex-col gap-3"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="400"
          >
            <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaClock /> Opening Hours
            </h4>
            <ul className="space-y-2 text-[#FFF5E6] leading-relaxed">
              <li>Mon-Fri: 9am - 9pm</li>
              <li>Sat-Sun: 10am - 8pm</li>
              <li>🎉 Open all days</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="border-t border-[#4A2C2C] mt-8 pt-6 text-center text-[#FFF5E6]/90 text-sm"
          data-aos="fade-in"
          data-aos-duration="1000"
          data-aos-delay="600"
        >
          <p>© 2024 Sweet Cakes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;