import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HomeIcon, ArrowRightIcon } from '@heroicons/react/24/solid';
import DSAAnimationBackground from '../components/DSAAnimationBackground';

const NotFoundPage = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2,
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-4 relative overflow-hidden">
      <DSAAnimationBackground />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center flex flex-col items-center bg-slate-800/50 backdrop-blur-md p-8 sm:p-12 rounded-2xl border border-slate-700 shadow-2xl shadow-cyan-500/10"
      >
        <motion.h1
          variants={itemVariants}
          className="text-7xl sm:text-9xl font-extrabold text-cyan-400"
        >
          404
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-4xl font-bold mt-4 text-white"
        >
          Page Not Found
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-md sm:text-lg text-slate-400 mt-4 max-w-md"
        >
          Oops! It seems you've ventured into uncharted territory. The page you're looking for doesn't exist.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            <HomeIcon className="h-5 w-5" />
            <span>Go to Homepage</span>
          </Link>
          <Link
            to="/tracker"
            className="inline-flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            <span>Go to Tracker</span>
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;