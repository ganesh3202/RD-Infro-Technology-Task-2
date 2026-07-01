import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiChevronDown, FiActivity, FiLayers, FiDollarSign, FiCpu } from 'react-icons/fi';
import heroImg from '../assets/images/hero_interior_preview.png';

const Home = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const features = [
    {
      icon: <FiLayers className="w-6 h-6 text-brand-indigo" />,
      title: 'Interactive 2D Grid Canvas',
      desc: 'Drag, rotate, and scale high-fidelity furniture items. Design your space pixel-by-pixel with ease.'
    },
    {
      icon: <FiDollarSign className="w-6 h-6 text-brand-purple" />,
      title: 'Real-time Budget Calculator',
      desc: 'Instant estimation of flooring, paint, labor, electrical, and furniture costs. Export reports instantly.'
    },
    {
      icon: <FiCpu className="w-6 h-6 text-brand-cyan" />,
      title: 'AI Smart Suggestions',
      desc: 'Dynamic design checking alerts you to overcrowding, mismatching style themes, or budget limit warning signs.'
    },
    {
      icon: <FiActivity className="w-6 h-6 text-emerald-400" />,
      title: 'Analytics Dashboard',
      desc: 'Stunning statistical breakdowns of area usage, cost density, and item distribution with Chart.js.'
    }
  ];

  const galleryItems = [
    { name: 'Scandinavian Bedroom', tag: 'Warm & Minimalist', cost: '$12,500' },
    { name: 'Modern Industrial Lounge', tag: 'Raw Wood & Metal', cost: '$24,800' },
    { name: 'Boho Oasis Sitting Room', tag: 'Organic & Cozy', cost: '$16,200' }
  ];

  const testimonials = [
    {
      quote: "DreamHouse AI transformed how I plan rooms. The budget estimator is unbelievably accurate, and my client was wowed by the layout proposal.",
      author: "Sarah Jenkins",
      role: "Freelance Interior Designer"
    },
    {
      quote: "No complex CAD files or steep learning curves. I designed my kitchen layout, selected flooring tiles, and got a PDF cost report in 20 minutes.",
      author: "Marcus Vance",
      role: "Homeowner"
    }
  ];

  const faqs = [
    {
      q: "How does the drag-and-drop room designer work?",
      a: "Our canvas lets you place furniture from a curated library, drag items to reposition them, rotate them by clicking the rotate action, and scale them to match your exact room dimensions."
    },
    {
      q: "Can I customize wall colors and flooring materials?",
      a: "Yes! The Color Studio lets you test high-end paint palettes, and the Flooring Studio features hardwood, marble, granite, ceramic tiles, and luxury vinyl with instant pricing estimates."
    },
    {
      q: "Are designs saved? Can I make copies?",
      a: "Yes! All projects are stored on your browser using Local Storage. You can save, rename, duplicate templates, or delete designs anytime from the Projects manager."
    }
  ];

  return (
    <div className="pt-24 pb-12 overflow-x-hidden min-h-screen">
      
      {/* 1. HERO SECTION WITH ANIMATED BACKDROP */}
      <section className="relative max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Glow Spheres */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-brand-indigo/15 blur-3xl -z-10 animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 rounded-full bg-brand-cyan/15 blur-3xl -z-10"></div>
        
        {/* Text Area */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-xs text-brand-cyan font-semibold tracking-wide">
            <span className="flex h-2 w-2 rounded-full bg-brand-cyan"></span>
            <span>Vite + React Platform</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight text-white">
            Plan, Style & Budget <br />
            Your <span className="text-gradient-primary">Dream Space</span>
          </h1>
          <p className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Drag furniture, customize walls & flooring, and track expenses dynamically with our premium interior planning workspace.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link 
              to="/designer" 
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple hover:from-brand-indigoDark hover:to-brand-purpleDark text-white font-semibold transition-all duration-300 shadow-neon-indigo hover:shadow-neon-indigo/60"
            >
              <span>Start Planning Free</span>
              <FiArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/dashboard" 
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-all font-semibold"
            >
              <span>Explore Dashboard</span>
            </Link>
          </div>
        </motion.div>

        {/* Hero Image Showcase */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 relative max-w-lg lg:max-w-none w-full"
        >
          <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan opacity-35 blur-lg"></div>
          <div className="relative glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <img 
              src={heroImg} 
              alt="Premium Living Room Interior Design" 
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700" 
            />
            {/* Overlay pill indicator */}
            <div className="absolute bottom-4 left-4 glass-panel rounded-xl px-4 py-2 border border-white/10 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
              <span className="text-xs text-white font-medium">Smart Canvas Active</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. STATS BAR */}
      <section className="border-y border-white/5 bg-slate-900/40 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="font-display font-extrabold text-3xl md:text-4xl text-brand-indigo">50K+</h3>
            <p className="text-xs md:text-sm text-slate-400 mt-1 uppercase tracking-wider font-semibold">Designs Rendered</p>
          </div>
          <div>
            <h3 className="font-display font-extrabold text-3xl md:text-4xl text-brand-purple">99.4%</h3>
            <p className="text-xs md:text-sm text-slate-400 mt-1 uppercase tracking-wider font-semibold">Cost Accuracy</p>
          </div>
          <div>
            <h3 className="font-display font-extrabold text-3xl md:text-4xl text-brand-cyan">150+</h3>
            <p className="text-xs md:text-sm text-slate-400 mt-1 uppercase tracking-wider font-semibold">Furniture Models</p>
          </div>
          <div>
            <h3 className="font-display font-extrabold text-3xl md:text-4xl text-emerald-400">100%</h3>
            <p className="text-xs md:text-sm text-slate-400 mt-1 uppercase tracking-wider font-semibold">Client Satisfaction</p>
          </div>
        </div>
      </section>

      {/* 3. FEATURE CARDS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
            Everything You Need to <span className="text-gradient-primary">Design Like a Pro</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Skip complex CAD blueprints. Our intuitive suite guides you through dimensional planning, texture mappings, and budgeting loops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-white/5 flex items-center justify-center">
                  {feat.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-slate-100">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. HOUSE SHOWCASE / STYLE GALLERY */}
      <section className="bg-gradient-to-b from-darkBg-950 via-slate-900/40 to-darkBg-950 py-20 px-4">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-xs uppercase tracking-widest text-brand-purple font-extrabold">Inspiring Templates</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white mt-1">Interior Inspiration Studio</h2>
            </div>
            <p className="text-slate-400 max-w-md text-sm">
              Discover beautiful starter layouts representing contemporary design movements. Load them into your planner in one click.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {galleryItems.map((item, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden glass-card p-2">
                <div className="h-56 bg-slate-800 rounded-xl flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-indigo/40 via-brand-purple/20 to-brand-cyan/20 opacity-80 group-hover:scale-105 transition-transform duration-500"></div>
                  <span className="font-display font-bold text-slate-300 z-10 text-center px-4">{item.name} Layout Blueprint</span>
                </div>
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">{item.name}</h4>
                    <span className="text-xs text-slate-400">{item.tag}</span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/20">
                    Est: {item.cost}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-brand-cyan font-extrabold">Success Stories</span>
            <h2 className="font-display font-bold text-3xl text-white">Why Designers Love Us</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Read how decorators, architects, and remodelers leverage our workspace to map out interior aesthetics and budget boundaries.
            </p>
          </div>
          
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-6 flex flex-col justify-between border-l-2 border-l-brand-indigo">
                <p className="text-sm text-slate-300 italic leading-relaxed">"{t.quote}"</p>
                <div className="mt-6 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-indigo to-brand-purple flex items-center justify-center text-white font-bold text-xs uppercase">
                    {t.author[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">{t.author}</h4>
                    <span className="text-[10px] text-slate-400">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section id="faq" className="max-w-4xl mx-auto px-4 md:px-8 py-16 border-t border-white/5">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl text-white">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-sm mt-2">Clear your doubts about using the DreamHouse planner</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="glass-card rounded-xl overflow-hidden cursor-pointer"
              onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
            >
              <div className="p-5 flex justify-between items-center text-slate-200 hover:text-white transition-colors">
                <h4 className="font-semibold text-sm md:text-base">{faq.q}</h4>
                <FiChevronDown className={`w-5 h-5 transform transition-transform duration-300 ${activeFaq === idx ? 'rotate-180 text-brand-cyan' : 'text-slate-400'}`} />
              </div>
              {activeFaq === idx && (
                <div className="px-5 pb-5 pt-1 text-sm text-slate-400 leading-relaxed border-t border-white/5">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. CONTACT / CTA */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="glass-panel rounded-2xl shadow-glass border border-white/10 p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-brand-cyan/15 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-purple/15 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-display font-bold text-3xl text-white">Ready to Design Your Dream Home?</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Launch our workspace, layout your rooms, customize materials, and calculate costs down to the last square foot.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/designer" 
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan hover:brightness-110 text-white font-semibold shadow-neon-purple"
              >
                Launch Room Designer
              </Link>
              <Link 
                to="/about" 
                className="px-8 py-3.5 rounded-xl bg-slate-800 border border-white/10 hover:bg-slate-700 text-slate-200 font-semibold"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
