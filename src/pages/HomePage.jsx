

// // src/pages/HomePage.jsx
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// // --- 1. IMPORT THE NEW ICON ---
// import { ViewColumnsIcon, ChartPieIcon, ClockIcon, RectangleStackIcon } from '@heroicons/react/24/solid';
// import DSAAnimationBackground from '../components/DSAAnimationBackground';

// const HomePage = () => {
//   const featureVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut"
//       }
//     }
//   };

//   return (
//     <div className="bg-slate-900 text-white min-h-screen relative">
//       <DSAAnimationBackground />

//       <div className="relative z-10">
//         <header className="absolute top-0 left-0 w-full p-4">
//           <div className="container mx-auto flex justify-between items-center">

//           <Link to='/login'>
//             <h1 className="text-2xl font-bold">DSA Tracker</h1>
          
//           </Link>

//             <div className="space-x-2">
//               <Link to="/login" className="px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">
//                 Sign In
//               </Link>
//                 <Link to="/about" className="px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">
//                 About
//               </Link>
//                 <Link to="/contact" className="px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">
//                 Contact Us
//               </Link>
//                 <Link to="/roadmap" className="px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">
//                 UpComing
//               </Link>
                
//               <Link to="/register" className="bg-cyan-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-cyan-500 transition-colors">
//                 Get Started
//               </Link>

//             </div>
//           </div>
//         </header>
        
//         <section className="h-screen flex items-center justify-center text-center p-4">
//           <div>
//             <motion.h1 
//               initial={{ opacity: 0, y: -30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.2 }}
//               className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500"
//             >
//               Master Your DSA Journey
//             </motion.h1>
//             <motion.p 
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.4 }}
//               className="mt-4 max-w-2xl mx-auto text-lg text-slate-400"
//             >
//               Your personal dashboard to track, practice, and revise Data Structures and Algorithms with a proven, pattern-based approach.
//             </motion.p>
//             <motion.div
//               initial={{ opacity: 0, scale: 0.8 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.5, delay: 0.8 }}
//               className="mt-8"
//             >
//               <Link to="/register" className="bg-cyan-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/40">
//                 Start Practicing for Free
//               </Link>
//             </motion.div>
//           </div>
//         </section>

//         <section className="py-20 px-4 bg-slate-900">
//           <div className="container mx-auto text-center">
//             <h2 className="text-4xl font-bold mb-12">Why DSA Tracker?</h2>
//             {/* --- 2. UPDATE THE GRID LAYOUT FOR 4 ITEMS --- */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//               <motion.div 
//                 variants={featureVariants}
//                 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }}
//                 className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700"
//               >
//                 <ViewColumnsIcon className="h-12 w-12 mx-auto text-cyan-400 mb-4" />
//                 <h3 className="text-2xl font-bold mb-2">Pattern-Based Learning</h3>
//                 <p className="text-slate-400">
//                   Learn the underlying patterns that appear in countless questions, making you a more effective problem solver.
//                 </p>
//               </motion.div>
//               <motion.div 
//                 variants={featureVariants}
//                 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }}
//                 className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700"
//               >
//                 <ChartPieIcon className="h-12 w-12 mx-auto text-purple-400 mb-4" />
//                 <h3 className="text-2xl font-bold mb-2">Visualize Your Progress</h3>
//                 <p className="text-slate-400">
//                   Track your activity streaks and analyze your progress by topic and difficulty with insightful statistics.
//                 </p>
//               </motion.div>
//               <motion.div 
//                 variants={featureVariants}
//                 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }}
//                 className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700"
//               >
//                 <ClockIcon className="h-12 w-12 mx-auto text-green-400 mb-4" />
//                 <h3 className="text-2xl font-bold mb-2">Smart Revision Tools</h3>
//                 <p className="text-slate-400">
//                   Use the built-in revision planner and spaced repetition reminders to solidify your knowledge before interviews.
//                 </p>
//               </motion.div>
//               {/* --- 3. ADD THE NEW FEATURE BOX FOR CUSTOM LISTS --- */}
//               <motion.div 
//                 variants={featureVariants}
//                 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }}
//                 className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700"
//               >
//                 <RectangleStackIcon className="h-12 w-12 mx-auto text-orange-400 mb-4" />
//                 <h3 className="text-2xl font-bold mb-2">Create Custom Lists</h3>
//                 <p className="text-slate-400">
//                   Organize questions into personal lists for targeted practice, like preparing for a specific company's interview.
//                 </p>
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         <footer className="text-center py-8 border-t border-slate-800 bg-slate-900">
//           <p className="text-slate-500">&copy; {new Date().getFullYear()} DSA Tracker. All Rights Reserved.</p>
//         </footer>
//       </div>
//     </div>
//   );
// };

// export default HomePage;

// src/pages/HomePage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ViewColumnsIcon,
  ChartPieIcon,
  ClockIcon,
  RectangleStackIcon,
  Bars3Icon, // Hamburger icon
  XMarkIcon,  // Close icon
} from '@heroicons/react/24/solid';
import DSAAnimationBackground from '../components/DSAAnimationBackground';

const HomePage = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // This effect handles closing the mobile menu when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menu_ref.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  const featureVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2, ease: 'easeOut' } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2, ease: 'easeIn' } },
  };

  // Define navigation links to avoid repetition
  const navLinks = [
    { href: '/about', label: 'About' },
    { href: '/roadmap', label: 'Roadmap' },
    { href: '/contact', label: 'Contact Us' },
  ];

  return (
    <div className="bg-slate-900 text-white min-h-screen relative">
      <DSAAnimationBackground />

      <div className="relative z-10">
        <header className="absolute top-0 left-0 w-full p-4 z-20">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold">
              DSA <span className="text-cyan-400">Tracker</span>
            </Link>

            {/* Desktop Navigation (hidden on small screens) */}
            <nav className="hidden md:flex items-center space-x-2">
              {navLinks.map((link) => (
                <Link key={link.href} to={link.href} className="px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">
                  {link.label}
                </Link>
              ))}
              <Link to="/login" className="px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="bg-cyan-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-cyan-500 transition-colors">
                Get Started
              </Link>
            </nav>

            {/* Mobile Menu Button (visible on small screens) */}
            <div className="md:hidden">
              <button onClick={() => setMenuOpen(!isMenuOpen)} className="p-2 rounded-md hover:bg-slate-800 focus:outline-none">
                {isMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                ref={menuRef}
                variants={mobileMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="md:hidden absolute top-full left-0 w-full bg-slate-800/95 backdrop-blur-sm shadow-lg rounded-b-lg mt-2"
              >
                <nav className="flex flex-col p-4 space-y-2">
                  {navLinks.map((link) => (
                    <Link key={link.href} to={link.href} onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-md hover:bg-slate-700 transition-colors">
                      {link.label}
                    </Link>
                  ))}
                  <div className="border-t border-slate-700 my-2"></div>
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-md hover:bg-slate-700 transition-colors">
                    Sign In
                  </Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="bg-cyan-600 text-center px-4 py-3 rounded-md hover:bg-cyan-500 transition-colors font-semibold">
                    Get Started
                  </Link>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <section className="h-screen flex items-center justify-center text-center p-4">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500"
            >
              Master Your DSA Journey
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-4 max-w-2xl mx-auto text-lg text-slate-400"
            >
              Your personal dashboard to track, practice, and revise Data Structures and Algorithms with a proven, pattern-based approach.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-8"
            >
              <Link to="/register" className="bg-cyan-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/40">
                Start Practicing for Free
              </Link>
            </motion.div>
          </div>
        </section>

        {/* --- No changes needed for the sections below this line --- */}
        <section className="py-20 px-4 bg-slate-900">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl font-bold mb-12">Why DSA Tracker?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700">
                <ViewColumnsIcon className="h-12 w-12 mx-auto text-cyan-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Pattern-Based Learning</h3>
                <p className="text-slate-400">Learn the underlying patterns that appear in countless questions, making you a more effective problem solver.</p>
              </motion.div>
              <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700">
                <ChartPieIcon className="h-12 w-12 mx-auto text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Visualize Your Progress</h3>
                <p className="text-slate-400">Track your activity streaks and analyze your progress by topic and difficulty with insightful statistics.</p>
              </motion.div>
              <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700">
                <ClockIcon className="h-12 w-12 mx-auto text-green-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Smart Revision Tools</h3>
                <p className="text-slate-400">Use the built-in revision planner and spaced repetition reminders to solidify your knowledge before interviews.</p>
              </motion.div>
              <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700">
                <RectangleStackIcon className="h-12 w-12 mx-auto text-orange-400 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Create Custom Lists</h3>
                <p className="text-slate-400">Organize questions into personal lists for targeted practice, like preparing for a specific company's interview.</p>
              </motion.div>
            </div>
          </div>
        </section>

        <footer className="text-center py-8 border-t border-slate-800 bg-slate-900">
          <p className="text-slate-500">&copy; {new Date().getFullYear()} DSA Tracker. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;