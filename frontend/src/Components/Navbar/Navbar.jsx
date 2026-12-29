import React, { useState } from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";
import company_logo from '../../Assets/logo1.png';
import { Link, useLocation } from 'react-router-dom';
import Login from "../Login/Login";

const Navbar = () => {
  const location = useLocation();
  const activeItem = location.pathname.split('/')[1] || 'home';

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false); // State to handle login modal visibility

  // Function to open/close the login modal
  const toggleLoginModal = () => {
    setIsLoginOpen(!isLoginOpen);
  };

  return (
    <header className="bg-gradient-to-r from-blue-900 to-purple-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-2 px-6">
        {/* Logo */}
        <div className="flex items-center">
          <img
            className="h-10 w-auto object-contain md:h-12 lg:h-14 xl:h-16"
            src={company_logo}
            alt="Company Logo"
          />
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6">
          <Link
            to="/"
            className={`relative hover:text-gray-300 transition duration-300 ${activeItem === 'home' ? 'text-blue-300' : ''}`}
          >
            Home
            {activeItem === 'home' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
          </Link>
          <Link
            to="/about"
            className={`relative hover:text-gray-300 transition duration-300 ${activeItem === 'about' ? 'text-blue-300' : ''}`}
          >
            About
            {activeItem === 'about' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
          </Link>
          <Link
            to="/service"
            className={`relative hover:text-gray-300 transition duration-300 ${activeItem === 'service' ? 'text-blue-300' : ''}`}
          >
            Services
            {activeItem === 'service' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
          </Link>
          <Link
            to="/portfolio"
            className={`relative hover:text-gray-300 transition duration-300 ${activeItem === 'portfolio' ? 'text-blue-300' : ''}`}
          >
            Portfolio
            {activeItem === 'portfolio' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
          </Link>
          <Link
            to="/contact"
            className={`relative hover:text-gray-300 transition duration-300 ${activeItem === 'contact' ? 'text-blue-300' : ''}`}
          >
            Contact Us
            {activeItem === 'contact' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
          </Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <button className="hover:text-gray-300">
            <FaBell size={20} />
          </button>
          <button className="hover:text-gray-300" onClick={toggleLoginModal}>
            <FaUserCircle size={22} />
          </button>

          {/* Hamburger Menu for Mobile */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="block w-6 h-0.5 bg-white mb-1"></span>
            <span className="block w-6 h-0.5 bg-white mb-1"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsMenuOpen(false)}
          ></div>

          {/* Drawer Menu */}
          <nav className="fixed right-0 top-0 h-full w-3/4 sm:w-2/3 bg-gradient-to-b from-blue-900 via-purple-800 to-blue-600 text-white shadow-lg z-50 flex flex-col py-8 px-4 space-y-6 transition-transform transform translate-x-0">
            <button
              className="self-end text-gray-300 text-2xl"
              onClick={() => setIsMenuOpen(false)}
            >
              &#x2715;
            </button>
            <Link
              to="/"
              className={`block text-base relative hover:text-blue-300 transition duration-300 ${activeItem === 'home' ? 'text-blue-300' : ''}`}
            >
              Home
              {activeItem === 'home' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
            </Link>
            <Link
              to="/about"
              className={`block text-base relative hover:text-blue-300 transition duration-300 ${activeItem === 'about' ? 'text-blue-300' : ''}`}
            >
              About
              {activeItem === 'about' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
            </Link>
            <Link
              to="/service"
              className={`block text-base relative hover:text-blue-300 transition duration-300 ${activeItem === 'service' ? 'text-blue-300' : ''}`}
            >
              Services
              {activeItem === 'service' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
            </Link>
            <Link
              to="/portfolio"
              className={`block text-base relative hover:text-blue-300 transition duration-300 ${activeItem === 'portfolio' ? 'text-blue-300' : ''}`}
            >
              Portfolio
              {activeItem === 'portfolio' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
            </Link>
            <Link
              to="/contact"
              className={`block text-base relative hover:text-blue-300 transition duration-300 ${activeItem === 'contact' ? 'text-blue-300' : ''}`}
            >
              Contact Us
              {activeItem === 'contact' && <span className="absolute left-0 bottom-0 w-full h-[3px] bg-blue-300 transition-all duration-300 transform scale-x-100"></span>}
            </Link>
          </nav>
        </>
      )}

      {/* Conditionally render the login modal */}
      {isLoginOpen && <Login closeModal={toggleLoginModal} />}
    </header>
  );
};

export default Navbar;
