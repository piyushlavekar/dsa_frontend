// src/pages/LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { loginUser } from '../features/auth/authSlice';
import DSAAnimationBackground from '../components/DSAAnimationBackground';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // 👈 icon import

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false); // 👈 toggle state
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, status, error } = useSelector(state => state.auth);

  useEffect(() => {
    if (isAuthenticated) navigate('/tracker');
  }, [isAuthenticated, navigate]);

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const onSubmit = e => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  const formVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.6, ease: 'easeOut', delay: 0.2 }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 p-4 relative overflow-hidden">
      <DSAAnimationBackground />

      <div className="relative z-10 w-full flex justify-center">
        <motion.div
          variants={formVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md p-8 space-y-8 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl shadow-2xl shadow-cyan-500/20"
        >
          <h2 className="text-3xl font-bold text-center text-white">Sign In</h2>

          <form className="space-y-6" onSubmit={onSubmit}>
            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                onChange={onChange}
                className="w-full px-4 py-3 text-white bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
              />
            </div>

            {/* Password with eye toggle */}
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}  // 👈 toggles text/password
                name="password"
                placeholder="Password"
                required
                onChange={onChange}
                className="w-full px-4 py-3 pr-10 text-white bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-cyan-400"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-3 font-bold text-white bg-cyan-600 rounded-lg hover:bg-cyan-500 disabled:bg-slate-600 transition-all transform hover:scale-105"
            >
              {status === 'loading' ? 'Signing In...' : 'Sign In'}
            </button>

            {status === 'failed' && (
              <p className="text-red-400 text-center text-sm pt-2">
                {error?.msg || 'Login Failed'}
              </p>
            )}
          </form>

          <p className="text-center text-slate-400">
            Don't have an account?{' '}
            <Link to="/register" className="font-medium text-cyan-400 hover:underline">
              Sign Up
            </Link>
          </p>

          <div className="text-center pt-4 border-t border-slate-700">
            <Link to="/" className="text-sm text-slate-500 hover:text-cyan-400 transition-colors">
              &larr; Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
