import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeftIcon,
  CircleStackIcon,
  CodeBracketSquareIcon,
  CpuChipIcon,
  CommandLineIcon,
} from '@heroicons/react/24/solid';
import DSAAnimationBackground from '../components/DSAAnimationBackground';

const statusStyles = {
  'In Development': 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20',
  'Planned': 'bg-purple-400/10 text-purple-400 border-purple-400/20',
  'Beta': 'bg-green-400/10 text-green-400 border-green-400/20',
};

const FeatureRoadmapCard = ({ icon, title, status, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    viewport={{ once: true, amount: 0.3 }}
    className="bg-slate-800/70 p-6 rounded-xl border border-slate-700 h-full flex flex-col"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="bg-slate-700 p-3 rounded-lg">{icon}</div>
      <div className={`text-xs font-bold px-3 py-1 rounded-full border ${statusStyles[status]}`}>
        {status}
      </div>
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-400 flex-grow">{children}</p>
  </motion.div>
);

const RoadmapPage = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 md:p-8 relative overflow-hidden">
      <DSAAnimationBackground />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3">
            Our Roadmap
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            We're constantly working to make DSA Tracker the ultimate learning hub. Here's a glimpse of what's coming next.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FeatureRoadmapCard
            icon={<CircleStackIcon className="h-8 w-8 text-cyan-400" />}
            title="SQL Practice Arena"
            status="In Development"
          >
            Sharpen your database skills with a dedicated SQL practice zone. Tackle problems ranging from basic queries to complex joins and window functions, essential for data-centric roles and backend interviews.
          </FeatureRoadmapCard>

          <FeatureRoadmapCard
            icon={<CommandLineIcon className="h-8 w-8 text-green-400" />}
            title="Integrated Online Compiler"
            status="In Development"
          >
            Code, compile, and test your solutions directly within the platform. Our integrated compiler will support multiple languages, providing a seamless practice experience without ever leaving the tracker.
          </FeatureRoadmapCard>

          <FeatureRoadmapCard
            icon={<CodeBracketSquareIcon className="h-8 w-8 text-purple-400" />}
            title="Core Language Hub"
            status="Planned"
          >
            Master the fundamentals. We're building a dedicated learning path for core concepts in popular languages like Python, Java, and C++, focusing on the specific syntax and libraries crucial for DSA.
          </FeatureRoadmapCard>

          <FeatureRoadmapCard
            icon={<CpuChipIcon className="h-8 w-8 text-yellow-400" />}
            title="AI / ML Learning Path"
            status="Planned"
          >
            Dive into the world of Artificial Intelligence and Machine Learning. This path will guide you through foundational concepts, key algorithms, and practical implementation with popular libraries like Scikit-learn and TensorFlow.
          </FeatureRoadmapCard>
        </div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-center mt-20"
        >
            <h2 className="text-2xl font-bold text-white">Have an idea?</h2>
            <p className="text-slate-400 mt-2 mb-6">We'd love to hear your suggestions. Reach out to us!</p>
            <Link to="/contact" className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                Contact Us
            </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default RoadmapPage;