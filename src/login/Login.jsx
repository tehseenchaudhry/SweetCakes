import React from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';

const Login = () => {
 

  return (
    <div className="min-h-screen bg-[#FFF5E6] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Header with Cake Decoration */}
        <div className="h-24  bg-gradient-to-r from-[#C4A484] to-[#4A2C2C] relative">
          <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
            <div className="w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center">
              <span className="text-4xl">🍰</span>
            </div>
          </div>
        </div>

        {/* Login Form */}
        <div className="pt-16 pb-8 px-8">
          <h2 className="text-3xl font-bold text-center text-[#4A2C2C] mb-2">
            Welcome Back!
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Please login to your account
          </p>

          <form className="space-y-6">
            
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-[#4A2C2C] mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C4A484] focus:ring-2 focus:ring-[#C4A484]/20 transition"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-[#4A2C2C] mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type= "password"
                  name="password"
                  required
                  placeholder="Enter your password"
                  className="block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C4A484] focus:ring-2 focus:ring-[#C4A484]/20 transition"
                />
               
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  className="w-4 h-4 accent-[#C4A484]"
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <Link 
                to="/forgot-password" 
                className="text-sm text-[#C4A484] hover:text-[#4A2C2C] transition"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#C4A484] text-[#4A2C2C] py-3 rounded-lg font-bold text-lg hover:bg-opacity-90 transition"
            >
              Sign In
            </button>

            {/* Sign Up Link */}
            <p className="text-center text-gray-600">
              Don't have an account?{' '}
              <Link 
                to="/signup" 
                className="text-[#C4A484] font-semibold hover:text-[#4A2C2C] transition"
              >
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;