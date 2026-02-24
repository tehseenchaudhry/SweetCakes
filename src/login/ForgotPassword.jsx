import React from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaArrowLeft } from 'react-icons/fa';

const ForgotPassword = () => {

  return (
    <div className="min-h-screen bg-[#FFF5E6] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Header with Cake Decoration */}
        <div className="h-24 bg-gradient-to-r from-[#C4A484] to-[#4A2C2C] relative">
          <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
            <div className="w-24 h-24 bg-white rounded-full shadow-lg flex items-center justify-center">
              <span className="text-4xl">🔐</span>
            </div>
          </div>
        </div>

        {/* Forgot Password Form */}
        <div className="pt-16 pb-8 px-8">
          
          {/* Back to Login Link */}
          <Link 
            to="/login" 
            className="inline-flex items-center gap-2 text-[#4A2C2C] hover:text-[#C4A484] transition mb-4"
          >
            <FaArrowLeft size={14} /> Back to Login
          </Link>

          <h2 className="text-3xl font-bold text-center text-[#4A2C2C] mb-2">
            Forgot Password?
          </h2>

         
            <form  className="space-y-6">
              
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
                    required
                    placeholder="Enter your registered email"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C4A484] focus:ring-2 focus:ring-[#C4A484]/20 transition"
                  />
                </div>
              </div>

              {/* Reset Button */}
              <button
                type="submit"
                className="w-full bg-[#C4A484] text-[#4A2C2C] py-3 rounded-lg font-bold text-lg hover:bg-opacity-90 transition"
              >
                Send Reset Link
              </button>
            </form>
       
         
          {/* Sign Up Link */}
          <p className="text-center text-gray-600 mt-6">
            Don't have an account?{' '}
            <Link 
              to="/signup" 
              className="text-[#C4A484] font-semibold hover:text-[#4A2C2C] transition"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;