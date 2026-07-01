import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FiSun, FiMoon, FiMenu, FiX, FiHome, FiLayout, FiCompass, FiDollarSign, FiTrendingUp, FiFolder, FiInfo, FiUser } from 'react-icons/fi';
import { useHouse } from '../../context/HouseContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { theme, toggleTheme, currentProject } = useHouse();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home', icon: <FiHome /> },
    { path: '/dashboard', label: 'Dashboard', icon: <FiLayout /> },
    { path: '/designer', label: 'Designer', icon: <FiCompass /> },
    { path: '/budget', label: 'Budget', icon: <FiDollarSign /> },
    { path: '/analytics', label: 'Analytics', icon: <FiTrendingUp /> },
    { path: '/projects', label: 'Projects', icon: <FiFolder /> },
    { path: '/about', label: 'About', icon: <FiInfo /> }
  ];

  return (
    <nav className="fixed top-4 left-0 w-full z-50 px-4 md:px-8">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl shadow-glass px-4 md:px-8 py-3 flex items-center justify-between transition-colors duration-300">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-cyan flex items-center justify-center text-white font-display font-extrabold text-xl shadow-neon-indigo animate-pulse-slow">
            D
          </div>
          <span className="font-display font-bold text-lg md:text-xl tracking-tight hidden sm:inline-block bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent dark:from-white dark:to-slate-300 light:from-slate-800 light:to-slate-900">
            DreamHouse<span className="text-brand-cyan">AI</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-indigo/25 to-brand-purple/20 text-brand-cyan border border-brand-cyan/20 shadow-neon-cyan/10'
                    : 'text-slate-400 hover:text-white dark:text-slate-400 dark:hover:text-white light:text-slate-600 light:hover:text-slate-900 hover:bg-white/5'
                }`
              }
            >
              <span className="text-base">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>

        {/* Right Side Options (Theme, Profile, Mobile Menu Toggle) */}
        <div className="flex items-center space-x-3">
          {/* Active project pill indicator */}
          <div className="hidden md:flex items-center space-x-1 px-3 py-1.5 rounded-full bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200/80 border border-white/5 dark:border-white/5 light:border-slate-300 text-xs text-slate-300 dark:text-slate-300 light:text-slate-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="truncate max-w-[100px] font-semibold">{currentProject?.name}</span>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-800/40 dark:bg-slate-800/40 light:bg-slate-200/60 hover:bg-slate-800/80 dark:hover:bg-slate-800/80 light:hover:bg-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-brand-cyan transition-colors"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
          </button>

          {/* Profile Button */}
          <div className="w-9 h-9 rounded-xl bg-slate-800 dark:bg-slate-800 light:bg-slate-200 flex items-center justify-center border border-white/10 dark:border-white/10 light:border-slate-300 text-brand-cyan cursor-pointer hover:border-brand-cyan transition-all">
            <FiUser className="w-5 h-5" />
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white dark:text-slate-400 dark:hover:text-white light:text-slate-600 light:hover:text-slate-900 transition-colors"
          >
            {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-20 left-4 right-4 glass-panel rounded-2xl shadow-2xl p-4 transition-colors duration-300"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 p-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-brand-indigo/35 to-brand-purple/20 text-brand-cyan border border-brand-cyan/25'
                        : 'text-slate-400 hover:text-white dark:text-slate-400 dark:hover:text-white light:text-slate-600 light:hover:text-slate-900 hover:bg-white/5'
                    }`
                  }
                >
                  <span className="text-lg">{link.icon}</span>
                  <span>{link.label}</span>
                </NavLink>
              ))}

              {/* Mobile Project Info */}
              <div className="mt-2 pt-3 border-t border-white/5 dark:border-white/5 light:border-slate-200 flex justify-between items-center text-xs text-slate-500 px-3">
                <span>Active Project</span>
                <span className="text-slate-300 dark:text-slate-300 light:text-slate-800 font-semibold">{currentProject?.name}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
