import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaWhatsapp } from 'react-icons/fa';
import emailjs from "@emailjs/browser";
import { toast } from 'react-toastify';

const Contact = () => {
 const ref = useRef();
  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_7rulznn', 'template_nrqrtkb', ref.current, {
        publicKey: 't1FY4jgpMfqsGVWS-',
      })
      .then(() => {
        toast("Email sent successfully", { type: "success" });
      })
      .catch((err) => {
        console.log("error", err);
      });
  };


  
    const contactInfo = [
        {
            icon: <FaMapMarkerAlt className="text-2xl" />,
            title: "Visit Us",
            details: ["123 Bakery Street", "Food Court, New Delhi", "110001"]
        },
        {
            icon: <FaPhone className="text-2xl" />,
            title: "Call Us",
            details: ["+91 98765 43210", "+91 98765 43211"]
        },
        {
            icon: <FaEnvelope className="text-2xl" />,
            title: "Email Us",
            details: ["info@sweetcakes.com", "orders@sweetcakes.com"]
        },
        {
            icon: <FaClock className="text-2xl" />,
            title: "Working Hours",
            details: ["Mon - Sun: 9:00 AM - 9:00 PM", "Open all days"]
        }
    ];

    return (
        <section className="pt-32 pb-20 bg-gradient-to-b from-[#FFF5E6] to-white min-h-screen overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">

                {/* Header */}
              <div
   
    className="text-center mb-16"
>
    <div 
     data-aos="fade-down"
    data-aos-duration="800"
    className="flex justify-center items-center gap-4 mb-4">
        <div className="h-0.5 w-12 bg-[#C4A484]"></div>
        <span className="text-[#C4A484] font-semibold uppercase tracking-wider text-sm">
            Contact Us
        </span>
        <div className="h-0.5 w-12 bg-[#C4A484]"></div>
    </div>

    <h1
    data-aos="zoom-in"
    data-aos-duration="800"
    className="text-5xl md:text-6xl font-bold text-[#4A2C2C] mb-4">
        Get In <span className="text-[#C4A484]">Touch</span>
    </h1>
    <p 
     data-aos="fade-up"
    data-aos-duration="800"
    className="text-gray-600 text-lg max-w-2xl mx-auto">
        Have a question or want to place an order? We'd love to hear from you!
    </p>
</div>

                {/* Main Grid */}
                <div className="grid lg:grid-cols-3 gap-8 ">

                    {/* Left Side - Contact Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-1 space-y-6"
                    >
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                whileHover={{ 
                                    y: -8, 
                                    scale: 1.02,
                                    boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)"
                                }}
                                className="bg-white p-6 rounded-2xl shadow-lg"
                            >
                                <div className="flex items-start gap-4">
                                    <motion.div 
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="bg-[#C4A484] bg-opacity-20 p-4 rounded-xl text-[#4A2C2C]"
                                    >
                                        {info.icon}
                                    </motion.div>
                                    <div>
                                        <motion.h3 
                                            whileHover={{ color: "#C4A484" }}
                                            className="font-bold text-[#4A2C2C] text-lg mb-2"
                                        >
                                            {info.title}
                                        </motion.h3>
                                        {info.details.map((detail, i) => (
                                            <motion.p 
                                                key={i} 
                                                whileHover={{ color: "#4A2C2C" }}
                                                className="text-gray-600 mb-1"
                                            >
                                                {detail}
                                            </motion.p>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Right Side - Contact Form */}
                   <motion.div
  initial={{ opacity: 0, x: 30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="lg:col-span-2"
>
  <div className="bg-white rounded-3xl shadow-2xl overflow-hidden ">

    {/* Form Header */}
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-[#4A2C2C]/90 p-8 text-white"
    >
      <h2 className="text-3xl font-bold mb-2">Send us a Message</h2>
      <p className="opacity-90">We'll get back to you as soon as possible</p>
    </motion.div>

    {/* Form */}
    <form ref={ref} onSubmit={handleSubmit} className="p-8 space-y-6">

      {/* Name + Email */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <label className="block text-gray-700 font-medium mb-2">
            Your Name *
          </label>
          <input
            type="text"
            name="name"
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-2 focus:ring-[#C4A484]/20 transition"
            placeholder="John Doe"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <label className="block text-gray-700 font-medium mb-2">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-2 focus:ring-[#C4A484]/20 transition"
            placeholder="john@example.com"
          />
        </motion.div>
      </div>

      {/* Phone + Event */}
      <div className="grid md:grid-cols-2 gap-6">
        
        <div>
            <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <label className="block text-gray-700 font-medium mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-2 focus:ring-[#C4A484]/20 transition"
            placeholder="+91 98765 43210"
          />
            </motion.div>
        </div>

        <div>
            <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <label className="block text-gray-700 font-medium mb-2">
            Event Type
          </label>
          <select name='event' className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-2 focus:ring-[#C4A484]/20 transition">
            <option value="">Select an option</option>
            <option value="birthday">Birthday</option>
            <option value="wedding">Wedding</option>
            <option value="anniversary">Anniversary</option>
            <option value="other">Other</option>
          </select>
          </motion.div>
        </div>
       
      </div>

      {/* Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <label className="block text-gray-700 font-medium mb-2">
          Your Message *
        </label>
        <textarea
          required
          name="message"
          rows="5"
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#C4A484] focus:ring-2 focus:ring-[#C4A484]/20 transition"
          placeholder="Tell us about your cake requirements, event date, and any specific design ideas..."
        ></textarea>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="bg-[#4A2C2C] text-[#FFF5E6] px-10 py-4 rounded-xl font-semibold shadow-lg"
        >
          Send Message
        </motion.button>
      </motion.div>

    </form>
  </div>
</motion.div>
                </div>

                {/* Floating WhatsApp Button */}
                <motion.a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl z-50"
                >
                    <FaWhatsapp className="text-3xl" />
                </motion.a>
            </div>
        </section>
    );
};

export default Contact;