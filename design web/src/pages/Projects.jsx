import React, { useState } from 'react';
import { useHouse } from '../context/HouseContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiTrash2, FiCopy, FiEdit3, FiFolder, FiClock, FiDollarSign, FiGrid, FiFileText } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

const Projects = () => {
  const {
    projects,
    currentProjectId,
    setCurrentProjectId,
    createProject,
    deleteProject,
    duplicateProject,
    renameProject,
    getProjectCostReport
  } = useHouse();

  const navigate = useNavigate();

  // Modal triggers & local state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [targetProjId, setTargetProjId] = useState('');
  
  // Form fields
  const [newProjName, setNewProjName] = useState('');
  const [newProjBudget, setNewProjBudget] = useState(30000);
  const [renameValue, setRenameValue] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newProjName.trim()) return;
    createProject(newProjName, newProjBudget);
    setNewProjName('');
    setNewProjBudget(30000);
    setShowCreateModal(false);
    navigate('/designer'); // direct to designer after project creation
  };

  const handleRenameSubmit = (e) => {
    e.preventDefault();
    if (!renameValue.trim()) return;
    renameProject(targetProjId, renameValue);
    setRenameValue('');
    setShowRenameModal(false);
  };

  const openRenameModal = (id, currentName) => {
    setTargetProjId(id);
    setRenameValue(currentName);
    setShowRenameModal(true);
  };

  const formatDate = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-white">Project Manager</h1>
          <p className="text-sm text-slate-400">Save, load, duplicate, or rename your visual interior designs.</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple hover:brightness-110 text-white font-semibold text-sm transition-all shadow-neon-indigo"
        >
          <FiPlus className="w-5 h-5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => {
          const report = getProjectCostReport(proj);
          const percent = Math.min(Math.round((report.total / proj.budgetLimit) * 100), 100);
          const isActive = proj.id === currentProjectId;
          const totalFurniture = proj.rooms.reduce((acc, curr) => acc + curr.furniture.length, 0);

          return (
            <motion.div
              key={proj.id}
              layout
              className={`glass-panel rounded-2xl p-6 flex flex-col justify-between border relative overflow-hidden transition-all duration-300 ${
                isActive 
                  ? 'border-brand-cyan shadow-neon-cyan/15 bg-darkBg-900/90' 
                  : 'border-white/5 hover:border-white/15'
              }`}
            >
              {/* Highlight badge for active project */}
              {isActive && (
                <div className="absolute top-0 right-0 px-3 py-1 rounded-bl-xl bg-gradient-to-r from-brand-indigo to-brand-cyan text-[10px] text-white font-bold tracking-wider uppercase">
                  Active
                </div>
              )}

              {/* Card Body */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg text-slate-100 truncate pr-12">{proj.name}</h3>
                  <span className="flex items-center text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                    <FiClock className="mr-1" />
                    Updated {formatDate(proj.updatedAt)}
                  </span>
                </div>

                {/* Notes/Snippet */}
                <p className="text-xs text-slate-400 line-clamp-2 h-8 italic">
                  {proj.notes || 'No description notes defined yet. Click "Load" to start writing notes.'}
                </p>

                {/* Counts */}
                <div className="grid grid-cols-3 gap-2 py-2 text-center bg-slate-900/40 rounded-xl border border-white/5">
                  <div>
                    <span className="block text-xs text-slate-500">Rooms</span>
                    <span className="text-sm font-semibold text-slate-200">{proj.rooms.length}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">Items</span>
                    <span className="text-sm font-semibold text-slate-200">{totalFurniture}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">Cost</span>
                    <span className="text-sm font-semibold text-brand-cyan">${report.total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Budget Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-400">Budget Limit</span>
                    <span className={`${percent > 90 ? 'text-red-400' : 'text-slate-300'}`}>
                      ${proj.budgetLimit.toLocaleString()} ({percent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        percent > 100 
                          ? 'bg-red-500' 
                          : percent > 85 
                          ? 'bg-amber-500' 
                          : 'bg-gradient-to-r from-brand-indigo to-brand-cyan'
                      }`}
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setCurrentProjectId(proj.id);
                    navigate('/designer');
                  }}
                  className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-brand-cyan hover:text-white text-xs font-semibold border border-white/5 hover:border-brand-cyan/30 transition-all"
                  title="Load project inside designer"
                >
                  <FiFolder />
                  <span>Load</span>
                </button>

                <button
                  onClick={() => duplicateProject(proj.id)}
                  className="p-2 rounded-lg bg-slate-800/40 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/5 transition-colors"
                  title="Duplicate Project"
                >
                  <FiCopy className="w-4 h-4" />
                </button>

                <button
                  onClick={() => openRenameModal(proj.id, proj.name)}
                  className="p-2 rounded-lg bg-slate-800/40 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/5 transition-colors"
                  title="Rename Project"
                >
                  <FiEdit3 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => deleteProject(proj.id)}
                  className="p-2 rounded-lg bg-slate-800/40 hover:bg-red-950/60 text-slate-400 hover:text-red-400 border border-white/5 hover:border-red-900/40 transition-colors"
                  title="Delete Project"
                >
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* --- CREATE MODAL --- */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCreateModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            {/* Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md glass-panel rounded-2xl border border-white/10 p-6 shadow-2xl space-y-6"
            >
              <div>
                <h3 className="font-display font-bold text-lg text-white">Create New Design Project</h3>
                <p className="text-xs text-slate-400 mt-1">Specify name and financial target limits.</p>
              </div>

              <form onSubmit={handleCreate} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-medium">Project Name</label>
                  <input
                    type="text"
                    required
                    value={newProjName}
                    onChange={(e) => setNewProjName(e.target.value)}
                    placeholder="e.g. Modern Penthouse Master"
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-medium">Budget Limit ($)</label>
                  <input
                    type="number"
                    required
                    min="1000"
                    value={newProjBudget}
                    onChange={(e) => setNewProjBudget(e.target.value)}
                    placeholder="30000"
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan"
                  />
                </div>

                <div className="pt-2 flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-sm font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple hover:brightness-110 text-white text-sm font-semibold transition-all shadow-neon-indigo"
                  >
                    Create Project
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- RENAME MODAL --- */}
      <AnimatePresence>
        {showRenameModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRenameModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-sm glass-panel rounded-2xl border border-white/10 p-6 shadow-2xl space-y-6"
            >
              <div>
                <h3 className="font-display font-bold text-lg text-white">Rename Project</h3>
                <p className="text-xs text-slate-400 mt-1">Provide a new descriptor identifier.</p>
              </div>

              <form onSubmit={handleRenameSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-medium">New Name</label>
                  <input
                    type="text"
                    required
                    value={renameValue}
                    onChange={(e) => setRenameValue(e.target.value)}
                    placeholder="Enter project name..."
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan"
                  />
                </div>

                <div className="pt-2 flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowRenameModal(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-sm font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple hover:brightness-110 text-white text-sm font-semibold transition-all shadow-neon-indigo"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Projects;
