import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, CodeBracketIcon, AcademicCapIcon, RocketLaunchIcon } from '@heroicons/react/24/solid';
import DSAAnimationBackground from '../components/DSAAnimationBackground'; // Reusing your cool background

const FeatureCard = ({ icon, title, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true, amount: 0.5 }}
    className="bg-slate-800/60 p-6 rounded-lg border border-slate-700"
  >
    <div className="flex items-center gap-4 mb-3">
      <div className="bg-cyan-500/10 p-2 rounded-lg">{icon}</div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <p className="text-slate-400">{children}</p>
  </motion.div>
);

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 md:p-8 relative overflow-hidden">
      <DSAAnimationBackground />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link to="/" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">
            About DSA Tracker
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Your personal command center for mastering Data Structures & Algorithms.
          </p>
        </motion.header>

        <section className="space-y-10">
          <FeatureCard
            icon={<CodeBracketIcon className="h-8 w-8 text-cyan-400" />}
            title="Our Mission"
          >
            In the competitive world of software engineering, a strong foundation in DSA is non-negotiable. Our mission is to provide an intuitive, motivating, and comprehensive platform that transforms the daunting task of DSA preparation into a structured and achievable journey. We aim to empower students and professionals to track their progress, identify weak points, and conquer their technical interviews.
          </FeatureCard>

          <FeatureCard
            icon={<RocketLaunchIcon className="h-8 w-8 text-purple-400" />}
            title="Why We Built This"
          >
            Like many of you, we've navigated the scattered landscape of LeetCode lists, YouTube tutorials, and unstructured notes. We wanted a single source of truth—a place to not only see the questions but to visualize progress, schedule revisions, and truly own the learning process. DSA Tracker was born from a desire to build the tool we wish we had when we started.
          </FeatureCard>

          <FeatureCard
            icon={<AcademicCapIcon className="h-8 w-8 text-green-400" />}
            title="Our Philosophy"
          >
            We believe in structured learning and consistent practice. Our curated lists and pattern-based organization reflect this philosophy. By breaking down complex topics into manageable patterns and tracking every step, you can build momentum and confidence, turning what was once overwhelming into a series of small, consistent wins.
          </FeatureCard>
        </section>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="text-center mt-16"
        >
          <Link
            to="/register"
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all transform hover:scale-105"
          >
            Start Your Journey Now
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;