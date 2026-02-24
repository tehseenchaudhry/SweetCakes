import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { LuShoppingCart } from "react-icons/lu";
import { FaRegHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { CakeContext } from '../../context/CakeContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { cartTotal, cartItems, wishlistItems } = useContext(CakeContext);

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlistItems?.length || 0;


  return (
    <>
      <nav
        className="fixed w-full z-50 transition-colors duration-500 
             backdrop-blur-md shadow-lg bg-[#C4A484] text-[#4A2C2C]"
           
         
      >
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">

          {/* Logo */}
          <img src="/logo.png" alt="Logo" className="h-16 w-28" />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="hover:text-[#FFF5E6]">Home</Link>
            <Link to="/cakes" className="hover:text-[#FFF5E6]">Cakes</Link>
            <Link to="/about" className="hover:text-[#FFF5E6]">About</Link>
            <Link to="/contact" className="hover:text-[#FFF5E6]">Contact</Link>
          </div>

          {/* Right Side Desktop */}
          <div className="hidden md:flex items-center gap-4">

            {/* Wishlist */}
            <Link to="/wishlist" className="relative cursor-pointer hover:text-[#FFF5E6]">
              <FaRegHeart className="text-2xl" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 text-[#4A2C2C] bg-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/addtocart" className="relative cursor-pointer hover:text-[#FFF5E6]">
              <LuShoppingCart className="text-2xl" />
              <span className="absolute -top-2 -right-2 text-[#4A2C2C] bg-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            </Link>

            {/* Login */}
            <Link to="/login" className="bg-[#4A2C2C]/90 text-[#FFF5E6] px-4 py-2 rounded-lg">
              Login
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-3">

            {/* Cart */}
            <Link to="/addtocart" className="relative cursor-pointer hover:text-[#FFF5E6]">
              <LuShoppingCart className="text-2xl" />
              <span className="absolute -top-2 -right-2 text-[#4A2C2C] bg-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {itemCount}
              </span>

            </Link>

            {/* Menu Toggle */}
            <button className="text-2xl" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <HiX /> : <HiMenu />}
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-[#C4A484]/90 p-4 flex flex-col gap-4">

            <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-[#FFF5E6]">
              Home
            </Link>

            <Link to="/cakes" onClick={() => setIsOpen(false)} className="hover:text-[#FFF5E6]">
              Cakes
            </Link>

            <Link to="/about" onClick={() => setIsOpen(false)} className="hover:text-[#FFF5E6]">
              About
            </Link>

            <Link to="/contact" onClick={() => setIsOpen(false)} className="hover:text-[#FFF5E6]">
              Contact
            </Link>

            <Link
              to="/wishlist"
              onClick={() => setIsOpen(false)}
              className="hover:text-[#FFF5E6] flex items-center gap-2"
            >
              <FaRegHeart className="text-xl" />
              {wishlistCount > 0 && (
                <span className="ml-1 bg-white text-[#4A2C2C] text-xs px-2 py-0.5 rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>


            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="bg-[#4A2C2C] text-[#FFF5E6] px-4 py-2 rounded-lg text-center"
            >
              Login
            </Link>

          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
