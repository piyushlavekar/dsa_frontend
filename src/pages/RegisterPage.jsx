

// src/pages/RegisterPage.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { registerUser } from '../features/auth/authSlice';
import DSAAnimationBackground from '../components/DSAAnimationBackground';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // 👈 icon import

const RegisterPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '', password2: '' });
  const [showPassword, setShowPassword] = useState(false);   // 👈 toggle for password
  const [showPassword2, setShowPassword2] = useState(false); // 👈 toggle for confirm password
  const [errorMsg, setErrorMsg] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, status, error } = useSelector(state => state.auth);

  useEffect(() => {
    if (isAuthenticated) navigate('/tracker');
  }, [isAuthenticated, navigate]);

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const onSubmit = e => {
    e.preventDefault();
    if (formData.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters');
      return;
    }
    if (formData.password !== formData.password2) {
      setErrorMsg('Passwords do not match');
      return;
    }
    setErrorMsg('');
    dispatch(registerUser({ email: formData.email, password: formData.password }));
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
          className="w-full max-w-md p-8 space-y-8 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl shadow-2xl shadow-purple-500/20"
        >
          <h2 className="text-3xl font-bold text-center text-white">Create Account</h2>

          <form className="space-y-6" onSubmit={onSubmit}>
            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                onChange={onChange}
                className="w-full px-4 py-3 text-white bg-slate-700/50 border border-slate-600 rounded-lg
                           focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              />
            </div>

            {/* Password with eye toggle */}
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                minLength="6"
                required
                onChange={onChange}
                className="w-full px-4 py-3 pr-10 text-white bg-slate-700/50 border border-slate-600 rounded-lg
                           focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-purple-400"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {/* Confirm Password with eye toggle */}
            <div className="relative">
              <input
                type={showPassword2 ? 'text' : 'password'}
                name="password2"
                placeholder="Confirm Password"
                minLength="6"
                required
                onChange={onChange}
                className="w-full px-4 py-3 pr-10 text-white bg-slate-700/50 border border-slate-600 rounded-lg
                           focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword2(prev => !prev)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-purple-400"
              >
                {showPassword2 ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-3 font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700
                         disabled:bg-slate-600 transition-all transform hover:scale-105"
            >
              {status === 'loading' ? 'Creating Account...' : 'Sign Up'}
            </button>

            {errorMsg && (
              <p className="text-red-400 text-center text-sm pt-2">{errorMsg}</p>
            )}
            {status === 'failed' && !errorMsg && (
              <p className="text-red-400 text-center text-sm pt-2">
                {error?.msg || 'Registration Failed'}
              </p>
            )}
          </form>

          <p className="text-center text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-purple-400 hover:underline">
              Sign In
            </Link>
          </p>

          <div className="text-center pt-4 border-t border-slate-700">
            <Link to="/" className="text-sm text-slate-500 hover:text-purple-400 transition-colors">
              &larr; Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
