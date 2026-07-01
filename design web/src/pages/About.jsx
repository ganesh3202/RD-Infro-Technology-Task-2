import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiLayers, FiDollarSign, FiTrendingUp, FiActivity } from 'react-icons/fi';

const About = () => {
  const stack = [
    { name: 'React.js (Vite)', role: 'Core frontend engine & fast compilation framework' },
    { name: 'Tailwind CSS', role: 'Premium UI styling framework with custom configurations' },
    { name: 'Framer Motion', role: 'Fluid page transit animations and hover effect triggers' },
    { name: 'Chart.js & React-Chartjs-2', role: 'Animated vector analytical dashboards' },
    { name: 'Context API', role: 'Global state orchestration for local storage syncing' }
  ];

  return (
    <div className="pt-28 pb-16 px-4 md:px-8 max-w-5xl mx-auto min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-12"
      >
        
        {/* Title */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-brand-cyan font-extrabold">Behind the Tech</span>
          <h1 className="font-display font-extrabold text-4xl text-white">About DreamHouse AI</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Discover the design philosophy, underlying frontend stack, and future roadmaps of our interactive planning platform.
          </p>
        </div>

        {/* 1. Overview */}
        <div className="glass-panel rounded-2xl p-8 border border-white/10 space-y-4">
          <h2 className="font-display font-bold text-xl text-slate-100">Project Overview</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            DreamHouse AI was conceived as a light, high-performance web alternative to heavy 3D architectural CAD systems. It allows homeowners, remodelers, and space planners to mock up room bounds (width, depth, height), experiment with designer wall colors and floor materials, drag-and-drop structural furniture, and instantly calculate costs down to labor estimates.
          </p>
          <p className="text-slate-300 text-sm leading-relaxed">
            By keeping the data structured in React state, our system computes real-time design validation suggestions (e.g. density alerts, material mismatches) and parses it into beautiful analytical visualizers.
          </p>
        </div>

        {/* 2. Key Modules */}
        <div className="space-y-4">
          <h2 className="font-display font-bold text-xl text-slate-100 text-center">Core Platform Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-xl p-5 space-y-2">
              <div className="flex items-center space-x-2 text-brand-indigo font-bold text-sm">
                <FiLayers className="w-5 h-5" />
                <span>Pointer-Event Drag Canvas</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                A custom visual layout workspace supporting click selection, translation dragging, 90/180-degree quick rotations, and width/depth scaling.
              </p>
            </div>

            <div className="glass-card rounded-xl p-5 space-y-2">
              <div className="flex items-center space-x-2 text-brand-purple font-bold text-sm">
                <FiDollarSign className="w-5 h-5" />
                <span>Financial Estimate Engine</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Applies standard rates to wall paint areas, ceiling dimensions, flooring square footage, electrical fixtures, and calculates flat labor overhead.
              </p>
            </div>

            <div className="glass-card rounded-xl p-5 space-y-2">
              <div className="flex items-center space-x-2 text-brand-cyan font-bold text-sm">
                <FiCpu className="w-5 h-5" />
                <span>Biophilic & Layout Checker</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Runs mathematical suggestions on furniture footprint density, wall-flooring color matching, and core focal furniture requirements.
              </p>
            </div>

            <div className="glass-card rounded-xl p-5 space-y-2">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                <FiTrendingUp className="w-5 h-5" />
                <span>Dynamic Analytics Wrapper</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Converts project dimensions, item quantities, and budget allocations into responsive bar, radar, and doughnut charts.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Tech Stack Table */}
        <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-4">
          <h2 className="font-display font-bold text-xl text-slate-100">Technology Stack Configuration</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-xs uppercase font-semibold">
                  <th className="py-3 px-4">Dependency</th>
                  <th className="py-3 px-4">Purpose & Implementation details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {stack.map((item, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-xs text-brand-cyan font-semibold">{item.name}</td>
                    <td className="py-3.5 px-4 text-xs">{item.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Future Enhancements */}
        <div className="glass-panel rounded-2xl p-8 border border-white/10 space-y-4">
          <h2 className="font-display font-bold text-xl text-slate-100">Future Enhancements Pipeline</h2>
          <ul className="space-y-3.5 text-sm text-slate-300">
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-2"></span>
              <span><strong>WebGL 3D Room Viewer</strong>: Convert the 2D plan layout into interactive 3D space blocks using Three.js.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-indigo mt-2"></span>
              <span><strong>AutoCAD / OBJ Export</strong>: Support downloading layouts as CAD dxf vectors or 3D models for industrial export.</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-purple mt-2"></span>
              <span><strong>Multiplayer Collaboration</strong>: Real-time room designing sharing links via WebSockets.</span>
            </li>
          </ul>
        </div>

        {/* Developer info */}
        <div className="text-center pt-8 border-t border-white/5 text-slate-500 text-xs">
          <p>DreamHouse AI v1.0.0 — Created by Senior React Design Architect.</p>
        </div>

      </motion.div>
    </div>
  );
};

export default About;
