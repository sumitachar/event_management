import React, { useState } from 'react';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import Register from '../Register/Register';
import { useDispatch } from 'react-redux';
import { loginUser, setUser } from '../../Redux/userReducer';

const Login = ({ closeModal }) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showRegister, setShowRegister] = useState(false); // State to toggle between login and register

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    setEmailError('');
    setPasswordError('');
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
  
    if (!password) {
      setPasswordError('Password is required');
      return;
    }
  
    try {
      const response = await dispatch(loginUser({ email, password })).unwrap();
  
      // console.log('Login successful:', response);
      alert("login successfull")
      
      // You can store user details in state if needed
      setUser(response.user);
      
      closeModal();
    } catch (error) {
      setEmailError(error); // Show error message from API
    }
  };
  

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-gradient-to-r from-teal-400 via-green-500 to-teal-600 p-8 rounded-lg shadow-xl w-96 transition-all duration-300 transform hover:scale-105">
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          {showRegister ? 'Register' : 'Login'}
        </h2>
        {showRegister ? (
          <Register
            closeModal={closeModal}
            setShowRegister={setShowRegister} // Pass function to toggle back to login
          />
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="mb-6 relative">
              <label className="block text-gray-100 text-sm font-semibold mb-2">Email</label>
              <div className="flex items-center border border-gray-300 rounded-md bg-white">
                <span className="px-3 text-teal-500">
                  <FaEnvelope />
                </span>
                <input
                  type="email"
                  className="w-full text-gray-300 p-3 border-none rounded-md outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                />
              </div>
              {emailError && <p className="text-red-500 text-xs mt-2">{emailError}</p>}
            </div>

            {/* Password Field */}
            <div className="mb-6 relative">
              <label className="block text-gray-100 text-sm font-semibold mb-2">Password</label>
              <div className="flex items-center border border-gray-300 rounded-md bg-white">
                <span className="px-3 text-teal-500">
                  <FaLock />
                </span>
                <input
                  type="password"
                  className="w-full text-gray-300 p-3 border-none rounded-md outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                />
              </div>
              {passwordError && <p className="text-red-500 text-xs mt-2">{passwordError}</p>}
            </div>

            {/* Submit Button */}
            <div className="flex justify-between items-center mb-6">
              <button
                type="submit"
                className="w-full bg-teal-600 text-white py-3 rounded-md hover:bg-teal-700 focus:outline-none transition-all duration-200 ease-in-out"
              >
                Login
              </button>
            </div>

            {/* Switch to Register */}
            <div className="text-center">
              <p className="text-white text-sm">
                Don't have an account?{' '}
                <button
                  type="button"
                  className="text-blue-600 hover:text-teal-950"
                  onClick={() => setShowRegister(true)} // Switch to Register
                >
                  Register Here
                </button>
              </p>
            </div>
          </form>
        )}
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default Login;
