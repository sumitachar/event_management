import React, { useState } from 'react';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import { signUpUser, verifyOtp } from '../../Redux/userReducer';
import { useSelector, useDispatch } from 'react-redux';

const Register = ({ closeModal, setShowRegister }) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const { signUpStatus, error } = useSelector((state) => state.user);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [showOtp, setShowOtp] = useState(false);
  const [correctOtp, setCorrectOtp] = useState(null);

  const generateOtp = () => {
    return Math.floor(1000 + Math.random() * 9000); // Generate a random 4-digit OTP
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');
    setOtpError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    if (!password) {
      setPasswordError('Password is required');
      return;
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      return;
    }
    
    const otpGenerated = generateOtp();
    setCorrectOtp(otpGenerated);
    dispatch(signUpUser({ email, password, correctOtp: otpGenerated }));
    setShowOtp(true);
  };
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
  
    if (attempts >= 3) {
      setOtpError('Maximum attempts reached!');
      return;
    }
  
    try {
      const response = await dispatch(verifyOtp({ email, otp })).unwrap();
  
      console.log('OTP verified successfully:', response);
      closeModal();
    } catch (error) {
      setAttempts(attempts + 1);
      setOtpError(error?.message || `Incorrect OTP. Attempt ${attempts + 1} of 3`);
    }
  };
  
  return (
    <div>
      <button
        onClick={() => setShowRegister(false)}
        className="text-teal-700 hover:text-red-900 mb-4"
      >
        &larr; Back to Login
      </button>

      {!showOtp ? (
        <form onSubmit={handleSubmit} autoComplete='off'>
          <div className="mb-6 relative">
            <label className="block text-gray-100 text-sm font-semibold mb-2">Email</label>
            <div className="flex items-center border border-gray-300 rounded-md bg-white">
              <span className="px-3 text-teal-500">
                <FaEnvelope />
              </span>
              <input
                type="email"
                className="w-full text-gray-400 p-3 border-none rounded-md outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
              />
            </div>
            {emailError && <p className="text-red-500 text-xs mt-2">{emailError}</p>}
          </div>

          <div className="mb-6 relative">
            <label className="block text-gray-100 text-sm font-semibold mb-2">Password</label>
            <div className="flex items-center border border-gray-300 rounded-md bg-white">
              <span className="px-3 text-teal-500">
                <FaLock />
              </span>
              <input
                type="password"
                className="w-full text-gray-400 p-3 border-none rounded-md outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
              />
            </div>
            {passwordError && <p className="text-red-500 text-xs mt-2">{passwordError}</p>}
          </div>

          <div className="mb-6 relative">
            <label className="block text-gray-100 text-sm font-semibold mb-2">Confirm Password</label>
            <div className="flex items-center border border-gray-300 rounded-md bg-white">
              <span className="px-3 text-teal-500">
                <FaLock />
              </span>
              <input
                type="password"
                className="w-full text-gray-400 p-3 border-none rounded-md outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Confirm your password"
              />
            </div>
            {confirmPasswordError && <p className="text-red-500 text-xs mt-2">{confirmPasswordError}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-3 rounded-md hover:bg-teal-700 focus:outline-none transition-all duration-200 ease-in-out"
          >
            Register
          </button>
        </form>
      ) : (
        <form onSubmit={handleOtpSubmit}>
          <div className="mb-6 relative">
            <label className="block text-gray-100 text-sm font-semibold mb-2">Enter OTP</label>
            <input
              type="text"
              className="w-full text-gray-400 p-3 border-none rounded-md outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength="4"
              required
              placeholder="Enter 4-digit OTP"
            />
            {otpError && <p className="text-red-500 text-xs mt-2">{otpError}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-3 rounded-md hover:bg-teal-700 focus:outline-none transition-all duration-200 ease-in-out"
          >
            Verify OTP
          </button>
        </form>
      )}
    </div>
  );
};

export default Register;
