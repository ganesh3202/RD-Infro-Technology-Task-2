import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiInstagram, FiMail, FiGlobe } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="border-t border-white/5 dark:border-white/5 light:border-slate-200 bg-darkBg-950/80 dark:bg-darkBg-950/80 light:bg-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand details */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-indigo to-brand-purple flex items-center justify-center text-white font-display font-extrabold text-lg">
                D
              </div>
              <span className="font-display font-bold text-lg text-slate-100 dark:text-slate-100 light:text-slate-800">
                DreamHouse<span className="text-brand-cyan">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed">
              Design, customize, and budget your future home in real-time with AI-driven suggestions and an interactive 2D layout platform.
            </p>
          </div>

          {/* Quick Nav links */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-800 mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/designer" className="text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-brand-cyan transition-colors">Room Designer</Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-brand-cyan transition-colors">Projects Dashboard</Link>
              </li>
              <li>
                <Link to="/budget" className="text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-brand-cyan transition-colors font-medium">Budget Report</Link>
              </li>
              <li>
                <Link to="/analytics" className="text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-brand-cyan transition-colors">Insights & Charts</Link>
              </li>
            </ul>
          </div>

          {/* Help & About */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-800 mb-4">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-brand-cyan transition-colors">About Us</Link>
              </li>
              <li>
                <a href="#faq" className="text-slate-400 dark:text-slate-400 light:text-slate-600 hover:text-brand-cyan transition-colors">Documentation / FAQ</a>
              </li>
              <li>
                <span className="text-slate-500 cursor-not-allowed">Terms of Service</span>
              </li>
              <li>
                <span className="text-slate-500 cursor-not-allowed">Privacy Policy</span>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-800 mb-4">Get In Touch</h4>
            <div className="flex items-center space-x-3 text-slate-400 dark:text-slate-400 light:text-slate-600">
              <a href="mailto:info@dreamhouseai.com" className="hover:text-brand-cyan transition-colors" title="Email">
                <FiMail className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-brand-cyan transition-colors" title="GitHub">
                <FiGithub className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-brand-cyan transition-colors" title="Twitter">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-cyan transition-colors" title="Instagram">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="https://dreamhouseai.com" target="_blank" rel="noreferrer" className="hover:text-brand-cyan transition-colors" title="Website">
                <FiGlobe className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Have questions? Join our Discord or check out our developer documentation page.
            </p>
          </div>

        </div>

        {/* Bottom border & copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 dark:border-white/5 light:border-slate-200 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DreamHouse AI. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            Crafted for premium visual design & interactive styling.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
