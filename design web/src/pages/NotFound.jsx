import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiAlertTriangle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="pt-32 pb-16 px-4 flex items-center justify-center min-h-[85vh]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full glass-panel rounded-2xl p-8 border border-white/10 text-center space-y-6 shadow-2xl"
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple shadow-neon-purple/20">
          <FiAlertTriangle className="w-8 h-8" />
        </div>
        
        <div className="space-y-2">
          <h1 className="font-display font-extrabold text-6xl text-white">404</h1>
          <h2 className="font-display font-bold text-xl text-slate-200">Page Not Found</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            The page you are looking for does not exist, or has been moved to another design coordinate.
          </p>
        </div>

        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple hover:brightness-110 text-white text-sm font-semibold transition-all shadow-neon-indigo"
          >
            <FiHome className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
