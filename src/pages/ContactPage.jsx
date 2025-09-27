import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, PaperAirplaneIcon } from '@heroicons/react/24/solid';
import DSAAnimationBackground from '../components/DSAAnimationBackground';
import { toast } from 'react-hot-toast';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | succeeded | failed

  // Get the access key from environment variables
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    // Create a FormData object to send to Web3Forms
    const data = new FormData();
    data.append('access_key', accessKey);
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('message', formData.message);
    data.append('subject', `New Message from DSA Tracker Contact Form`); // Optional: customize the email subject

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });

      const result = await response.json();

      if (result.success) {
        setStatus('succeeded');
        toast.success('Your message has been sent!');
        setFormData({ name: '', email: '', message: '' }); // Reset form
      } else {
        setStatus('failed');
        toast.error(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('failed');
      toast.error('An error occurred. Please check your connection.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4 relative overflow-hidden">
      <DSAAnimationBackground />
      <div className="relative z-10 max-w-xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link to="/" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 transition-colors">
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          className="bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl shadow-2xl shadow-purple-500/20 p-8"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white">Get In Touch</h2>
            <p className="text-slate-400 mt-2">We'd love to hear from you. Drop us a message!</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                <input type="text" name="name" id="name" required value={formData.name} onChange={onChange}
                  className="w-full px-4 py-3 text-white bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <input type="email" name="email" id="email" required value={formData.email} onChange={onChange}
                  className="w-full px-4 py-3 text-white bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
              <textarea name="message" id="message" rows="5" required value={formData.message} onChange={onChange}
                className="w-full px-4 py-3 text-white bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>

            <div>
              <button type="submit" disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-2 py-3 font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:bg-slate-600 transition-all transform hover:scale-105"
              >
                <PaperAirplaneIcon className="h-5 w-5" />
                <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;