import React from 'react';
import { useHouse } from '../context/HouseContext';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiSliders, FiPlus, FiDollarSign, FiBox, FiMaximize, FiArrowRight, FiActivity, FiBriefcase, FiAlertCircle, FiGrid } from 'react-icons/fi';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// Register Chart.js elements
ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const {
    projects,
    currentProject,
    setCurrentProjectId,
    currentProjectCosts,
    currentRoomSuggestions,
    getProjectCostReport
  } = useHouse();

  const navigate = useNavigate();

  // Basic stats derivatives
  const budgetLimit = currentProject?.budgetLimit || 30000;
  const totalCost = currentProjectCosts.total;
  const budgetPercent = Math.min(Math.round((totalCost / budgetLimit) * 100), 100);
  
  const roomCount = currentProject?.rooms?.length || 0;
  const furnitureCount = currentProject?.rooms?.reduce((acc, curr) => acc + curr.furniture.length, 0) || 0;
  
  // Calculate total floor area
  const totalArea = currentProject?.rooms?.reduce((acc, curr) => acc + (curr.width * curr.length), 0) || 0;

  // Chart data setup
  const chartData = {
    labels: ['Paint', 'Flooring', 'Furniture', 'Electrical', 'Decor', 'Labor'],
    datasets: [
      {
        data: [
          currentProjectCosts.paint,
          currentProjectCosts.flooring,
          currentProjectCosts.furniture,
          currentProjectCosts.electrical,
          currentProjectCosts.decoration,
          currentProjectCosts.labor
        ],
        backgroundColor: [
          'rgba(99, 102, 241, 0.65)',  // Indigo
          'rgba(168, 85, 247, 0.65)',  // Purple
          'rgba(6, 182, 212, 0.65)',   // Cyan
          'rgba(245, 158, 11, 0.65)',  // Amber
          'rgba(236, 72, 153, 0.65)',  // Pink
          'rgba(16, 185, 129, 0.65)'   // Emerald
        ],
        borderColor: [
          '#6366F1',
          '#A855F7',
          '#06B6D4',
          '#F59E0B',
          '#EC4899',
          '#10B930'
        ],
        borderWidth: 1.5,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#94A3B8', // slate-400
          font: { size: 11, family: 'Inter' },
          boxWidth: 12
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => ` $${context.raw.toLocaleString()}`
        }
      }
    }
  };

  const otherProjects = projects.filter(p => p.id !== currentProject?.id).slice(0, 3);

  return (
    <div className="pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* 1. TOP HEADER SUMMARY */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-brand-cyan">Overview Panel</span>
          <h1 className="font-display font-extrabold text-3xl text-white mt-1">
            {currentProject?.name}
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            {currentProject?.notes || 'No description notes saved. Load the designer workspace to write project notes.'}
          </p>
        </div>

        <Link
          to="/designer"
          className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple hover:brightness-110 text-white font-semibold text-sm transition-all shadow-neon-indigo"
        >
          <FiSliders className="w-4 h-4" />
          <span>Launch Workspace</span>
        </Link>
      </div>

      {/* 2. STATISTIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Cost card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Estimated Cost</span>
            <FiDollarSign className="w-5 h-5 text-brand-cyan" />
          </div>
          <div>
            <h3 className="font-display font-bold text-2xl text-white">
              ${totalCost.toLocaleString()}
            </h3>
            <span className="text-xs text-emerald-400">
              Computed in real-time
            </span>
          </div>
        </div>

        {/* Budget Limit card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Budget Target</span>
            <FiBriefcase className="w-5 h-5 text-brand-purple" />
          </div>
          <div>
            <h3 className="font-display font-bold text-2xl text-white">
              ${budgetLimit.toLocaleString()}
            </h3>
            <div className="flex items-center justify-between text-xs mt-1">
              <span className="text-slate-400">Utilization:</span>
              <span className={budgetPercent > 95 ? 'text-red-400 font-bold' : 'text-slate-300 font-semibold'}>
                {budgetPercent}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden mt-1.5">
              <div 
                className={`h-full rounded-full transition-all duration-300 ${
                  budgetPercent > 100 ? 'bg-red-500' : 'bg-brand-purple'
                }`}
                style={{ width: `${budgetPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Rooms Card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Rooms Created</span>
            <FiGrid className="w-5 h-5 text-brand-indigo" />
          </div>
          <div>
            <h3 className="font-display font-bold text-2xl text-white">
              {roomCount}
            </h3>
            <span className="text-xs text-slate-400">
              Total area: {totalArea.toLocaleString()} sq. ft.
            </span>
          </div>
        </div>

        {/* Furniture Card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Furniture Placed</span>
            <FiBox className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h3 className="font-display font-bold text-2xl text-white">
              {furnitureCount}
            </h3>
            <span className="text-xs text-slate-400">
              Avg: {roomCount > 0 ? Math.round(furnitureCount / roomCount) : 0} items per room
            </span>
          </div>
        </div>
      </div>

      {/* 3. CORE ANALYTICAL PANEL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Middle Column (Cost Distribution & Quick Actions) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Chart preview */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display font-bold text-lg text-slate-100">Project Cost Allocation</h3>
              <Link to="/analytics" className="text-xs text-brand-cyan hover:underline flex items-center space-x-1">
                <span>View Full Analytics</span>
                <FiArrowRight />
              </Link>
            </div>
            {totalCost === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-slate-500 text-sm">
                <span>No rooms or furniture created yet.</span>
                <Link to="/designer" className="text-brand-cyan underline mt-1">Add a room now</Link>
              </div>
            ) : (
              <div className="h-64 relative">
                <Doughnut data={chartData} options={chartOptions} />
              </div>
            )}
          </div>

          {/* Quick Actions Panel */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5">
            <h3 className="font-display font-bold text-lg text-slate-100 mb-6">Quick Design Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Link
                to="/designer"
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-white/5 text-slate-300 hover:text-white transition-all text-center"
              >
                <FiPlus className="w-6 h-6 text-brand-indigo mb-2" />
                <span className="text-xs font-semibold">New Room</span>
              </Link>
              <Link
                to="/designer"
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-white/5 text-slate-300 hover:text-white transition-all text-center"
              >
                <FiBox className="w-6 h-6 text-brand-purple mb-2" />
                <span className="text-xs font-semibold">Add Furniture</span>
              </Link>
              <Link
                to="/budget"
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-white/5 text-slate-300 hover:text-white transition-all text-center"
              >
                <FiDollarSign className="w-6 h-6 text-brand-cyan mb-2" />
                <span className="text-xs font-semibold">View Budget</span>
              </Link>
              <Link
                to="/projects"
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-white/5 text-slate-300 hover:text-white transition-all text-center"
              >
                <FiMaximize className="w-6 h-6 text-emerald-400 mb-2" />
                <span className="text-xs font-semibold">Manage Projects</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side Column (Suggestions & Other Projects) */}
        <div className="space-y-8">
          
          {/* Smart suggestion alerts */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col h-[320px]">
            <h3 className="font-display font-bold text-lg text-slate-100 mb-4 flex items-center">
              <FiActivity className="w-5 h-5 text-brand-cyan mr-2" />
              <span>Smart Tips</span>
            </h3>
            
            <div className="flex-grow overflow-y-auto space-y-3.5 pr-2">
              {currentRoomSuggestions.length === 0 ? (
                <div className="text-slate-500 text-xs text-center pt-8">
                  No notifications. Open a room inside the designer to get structural suggestions.
                </div>
              ) : (
                currentRoomSuggestions.map((sug, idx) => {
                  let badgeColor = 'bg-brand-indigo/10 border-brand-indigo/20 text-brand-cyan';
                  if (sug.type === 'danger') badgeColor = 'bg-red-950/20 border-red-900/30 text-red-400';
                  if (sug.type === 'warning') badgeColor = 'bg-amber-950/20 border-amber-900/30 text-amber-400';
                  if (sug.type === 'success') badgeColor = 'bg-emerald-950/20 border-emerald-900/30 text-emerald-400';

                  return (
                    <div 
                      key={idx} 
                      className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start space-x-2 ${badgeColor}`}
                    >
                      <FiAlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{sug.message}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Load quick projects list */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5">
            <h3 className="font-display font-bold text-lg text-slate-100 mb-4">Other Projects</h3>
            {otherProjects.length === 0 ? (
              <div className="text-slate-500 text-xs py-4 text-center">
                No alternative projects saved.
              </div>
            ) : (
              <div className="space-y-3">
                {otherProjects.map((p) => (
                  <div 
                    key={p.id} 
                    onClick={() => {
                      setCurrentProjectId(p.id);
                      navigate('/dashboard');
                    }}
                    className="p-3 rounded-xl bg-slate-900/50 hover:bg-slate-900 border border-white/5 hover:border-brand-cyan/20 cursor-pointer flex justify-between items-center transition-all"
                  >
                    <div>
                      <span className="block text-xs font-semibold text-slate-200 truncate max-w-[150px]">{p.name}</span>
                      <span className="text-[10px] text-slate-500">{p.rooms.length} Rooms</span>
                    </div>
                    <span className="text-xs text-brand-cyan font-bold">${getProjectCostReport(p).total.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 pt-3 border-t border-white/5 text-center">
              <Link to="/projects" className="text-xs text-brand-cyan hover:underline">
                View all saved projects
              </Link>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
