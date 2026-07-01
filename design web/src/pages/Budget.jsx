import React, { useState } from 'react';
import { useHouse } from '../context/HouseContext';
import { motion } from 'framer-motion';
import { FiDownload, FiPrinter, FiDollarSign, FiInfo, FiSliders } from 'react-icons/fi';
import { wallColors } from '../data/colors';
import { flooringCatalog } from '../data/flooring';
import { furnitureCatalog } from '../data/furniture';

const Budget = () => {
  const { currentProject, currentProjectCosts, updateProjectBudgetLimit } = useHouse();

  const [notesText, setNotesText] = useState(currentProject?.notes || '');

  if (!currentProject) {
    return (
      <div className="pt-28 text-center text-slate-500">
        No active project found. Load or create a project first.
      </div>
    );
  }

  // Compile individual cost line items for detailed view
  const compileLineItems = () => {
    const list = [];
    
    currentProject.rooms.forEach(room => {
      // 1. Paint Walls
      const wallArea = 2 * (room.width + room.length) * room.height;
      const paintPreset = wallColors.find(c => c.hex === room.wallColor) || wallColors[0];
      const paintTotal = Math.round(wallArea * paintPreset.pricePerSqFt);
      list.push({
        room: room.name,
        category: 'Paint',
        item: `Wall Paint: ${paintPreset.name}`,
        details: `${wallArea} sq. ft. @ $${paintPreset.pricePerSqFt.toFixed(2)}/sq.ft.`,
        cost: paintTotal
      });

      // 2. Paint Ceiling
      const ceilArea = room.width * room.length;
      const ceilTotal = Math.round(ceilArea * 1.10);
      list.push({
        room: room.name,
        category: 'Paint',
        item: 'Ceiling Base Coat Paint',
        details: `${ceilArea} sq. ft. @ $1.10/sq.ft.`,
        cost: ceilTotal
      });

      // 3. Flooring
      const floorPreset = flooringCatalog.find(f => f.id === room.floorType) || flooringCatalog[0];
      const floorTotal = Math.round(ceilArea * floorPreset.pricePerSqFt);
      list.push({
        room: room.name,
        category: 'Flooring',
        item: `Flooring: ${floorPreset.name}`,
        details: `${ceilArea} sq. ft. @ $${floorPreset.pricePerSqFt.toFixed(2)}/sq.ft.`,
        cost: floorTotal
      });

      // 4. Electrical
      const electTotal = Math.round((ceilArea * 0.60) + 120);
      list.push({
        room: room.name,
        category: 'Electrical',
        item: 'Fixtures & Copper Wiring Outlets',
        details: `Estimated based on size (${ceilArea} sq.ft.)`,
        cost: electTotal
      });

      // 5. Furniture
      room.furniture.forEach(placed => {
        const catalogItem = furnitureCatalog.find(item => item.id === placed.catalogId);
        if (catalogItem) {
          const areaDesc = placed.scaleX !== 1 || placed.scaleY !== 1 
            ? `Scaled: ${(catalogItem.width * placed.scaleX).toFixed(1)}' x ${(catalogItem.length * placed.scaleY).toFixed(1)}'`
            : `Standard size: ${catalogItem.width}' x ${catalogItem.length}'`;
            
          list.push({
            room: room.name,
            category: catalogItem.category === 'Decoration' ? 'Decoration' : 'Furniture',
            item: catalogItem.name,
            details: areaDesc,
            cost: catalogItem.price
          });
        }
      });
    });

    // 6. Labor overhead
    const subtotal = list.reduce((sum, item) => sum + item.cost, 0);
    const laborCost = Math.round(subtotal * 0.20);
    if (laborCost > 0) {
      list.push({
        room: 'Project Wide',
        category: 'Labor',
        item: 'Professional Contractor Installation Labor',
        details: '20% flat markup on material & logistics costs',
        cost: laborCost
      });
    }

    return list;
  };

  const lineItems = compileLineItems();
  const totalCost = currentProjectCosts.total;
  const budgetLimit = currentProject.budgetLimit;
  const remaining = budgetLimit - totalCost;
  const isOver = remaining < 0;

  // CSV Exporter
  const exportToCSV = () => {
    let csv = 'Room,Category,Item,Details,Cost ($)\n';
    lineItems.forEach(item => {
      csv += `"${item.room}","${item.category}","${item.item}","${item.details}",${item.cost}\n`;
    });
    csv += `\n"Total Project Cost",,,,${totalCost}\n`;
    csv += `"Budget Limit",,,,${budgetLimit}\n`;
    csv += `"Remaining Margin",,,,${remaining}\n`;

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `${currentProject.name.replace(/\s+/g, '_')}_Budget_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Browser-native PDF Print helper
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto min-h-screen printable-area">
      {/* Dynamic print-only style overrides */}
      <style>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          nav, footer, button, .no-print {
            display: none !important;
          }
          .printable-area {
            padding: 0 !important;
            margin: 0 !important;
          }
          .glass-panel {
            background: transparent !important;
            border: none !important;
            box-shadow: none !important;
          }
          .text-white, .text-slate-100 {
            color: black !important;
          }
          .text-slate-400, .text-slate-500 {
            color: #4b5563 !important;
          }
          table {
            border: 1px solid #d1d5db !important;
          }
          th {
            background-color: #f3f4f6 !important;
            color: black !important;
          }
        }
      `}</style>

      {/* 1. HEADER BAR */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 no-print">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-brand-cyan">Cost Analytics Sheet</span>
          <h1 className="font-display font-extrabold text-3xl text-white mt-1">Budget Calculator</h1>
          <p className="text-sm text-slate-400">Detailed itemized analysis of material, furniture, and labor fees.</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={exportToCSV}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-sm font-semibold transition-all"
          >
            <FiDownload />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-brand-cyan/20 hover:bg-brand-cyan text-brand-cyan hover:text-white border border-brand-cyan/20 text-sm font-semibold transition-all shadow-neon-cyan/15"
          >
            <FiPrinter />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Print-only Header Banner */}
      <div className="hidden print:block mb-8 text-center pb-6 border-b border-gray-300">
        <h1 className="text-3xl font-bold font-display">{currentProject.name} - Budget Invoice</h1>
        <p className="text-sm text-gray-600 mt-1">Generated via DreamHouse AI Platform on {new Date().toLocaleDateString()}</p>
      </div>

      {/* 2. STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Total Cost card */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-1">
          <span className="text-xs text-slate-400 uppercase font-semibold">Total Estimates</span>
          <h3 className="font-display font-extrabold text-3xl text-white">
            ${totalCost.toLocaleString()}
          </h3>
          <p className="text-[10px] text-slate-500">Material + Labor calculations</p>
        </div>

        {/* Budget limit adjust slider (Interactive!) */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-3 no-print">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 uppercase font-semibold">Adjust Target Limit</span>
            <span className="text-sm font-bold text-brand-purple">${budgetLimit.toLocaleString()}</span>
          </div>
          <div className="flex items-center space-x-3">
            <FiSliders className="text-slate-500 flex-shrink-0" />
            <input
              type="range"
              min="5000"
              max="150000"
              step="5000"
              value={budgetLimit}
              onChange={(e) => updateProjectBudgetLimit(currentProject.id, e.target.value)}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-purple"
            />
          </div>
        </div>

        {/* Print-only Budget limit representation */}
        <div className="hidden print:block glass-panel rounded-2xl p-6 border border-gray-300 space-y-1">
          <span className="text-xs text-slate-400 uppercase font-semibold">Target Budget Limit</span>
          <h3 className="font-display font-extrabold text-2xl">${budgetLimit.toLocaleString()}</h3>
        </div>

        {/* Margin card */}
        <div className={`glass-panel rounded-2xl p-6 border space-y-1 ${
          isOver 
            ? 'border-red-950/20 bg-red-950/10 text-red-400' 
            : 'border-emerald-950/20 bg-emerald-950/10 text-emerald-400'
        }`}>
          <span className="text-xs text-slate-400 uppercase font-semibold">Remaining Margin</span>
          <h3 className="font-display font-extrabold text-3xl">
            {isOver ? '-' : ''}${Math.abs(remaining).toLocaleString()}
          </h3>
          <p className="text-[10px] uppercase font-bold tracking-wider">
            {isOver ? 'Over Budget Limit' : 'Within Budget Target'}
          </p>
        </div>

      </div>

      {/* 3. DETAILED TABLE */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-white/5 bg-slate-900/20 flex items-center justify-between no-print">
          <h3 className="font-display font-bold text-sm text-slate-200">Itemized Cost Sheet</h3>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 border border-white/5 text-slate-400">
            {lineItems.length} Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 text-xs uppercase font-semibold bg-slate-900/40">
                <th className="py-3.5 px-6">Room</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Cost Item Details</th>
                <th className="py-3.5 px-4">Quantity / Spec Details</th>
                <th className="py-3.5 px-6 text-right">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {lineItems.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 px-6 text-center text-slate-500">
                    No layout items found. Open the Room Designer canvas and add rooms or furniture to populate budget sheets.
                  </td>
                </tr>
              ) : (
                lineItems.map((item, idx) => {
                  let badge = 'bg-slate-800 text-slate-400';
                  if (item.category === 'Paint') badge = 'bg-brand-indigo/15 text-brand-indigo';
                  if (item.category === 'Flooring') badge = 'bg-brand-purple/15 text-brand-purple';
                  if (item.category === 'Furniture') badge = 'bg-brand-cyan/15 text-brand-cyan';
                  if (item.category === 'Electrical') badge = 'bg-amber-400/10 text-amber-400';
                  if (item.category === 'Decoration') badge = 'bg-pink-400/10 text-pink-400';
                  if (item.category === 'Labor') badge = 'bg-emerald-400/10 text-emerald-400';

                  return (
                    <tr key={idx} className="hover:bg-white/5 transition-colors duration-200">
                      <td className="py-3.5 px-6 font-semibold text-slate-100">{item.room}</td>
                      <td className="py-3.5 px-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border border-white/5 uppercase tracking-wider ${badge}`}>
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-200 text-xs md:text-sm">{item.item}</td>
                      <td className="py-3.5 px-4 text-slate-400 text-xs">{item.details}</td>
                      <td className="py-3.5 px-6 text-right font-semibold text-brand-cyan">${item.cost.toLocaleString()}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
            
            {/* Total Row */}
            {lineItems.length > 0 && (
              <tfoot>
                <tr className="bg-slate-900/60 border-t border-white/10 font-bold">
                  <td colSpan="4" className="py-4 px-6 text-slate-300">Total Project Cost</td>
                  <td className="py-4 px-6 text-right text-brand-cyan text-base font-extrabold border-l border-white/5">${totalCost.toLocaleString()}</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* 4. BUDGET NOTES DISCLAIMER */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start no-print">
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 border border-white/5 space-y-3">
          <h3 className="font-display font-semibold text-sm text-slate-200">Project Budget Notes</h3>
          <p className="text-xs text-slate-400">
            Write customized instructions for contractor labor, supplier logistics notes, or styling goals. These notes persist in project files.
          </p>
          <textarea
            value={notesText}
            onChange={(e) => setNotesText(e.target.value)}
            placeholder="e.g. Call marble distributor by July 15th to negotiate Carrara prices..."
            rows="3"
            className="w-full bg-slate-950/80 border border-white/10 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-brand-cyan"
          />
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-3 text-xs text-slate-400">
          <h3 className="font-display font-semibold text-sm text-slate-200 flex items-center">
            <FiInfo className="w-4 h-4 text-brand-cyan mr-1.5" />
            <span>Estimator Breakdown</span>
          </h3>
          <p className="leading-relaxed">
            - <strong>Paint cost</strong> computes total wall surface area (perimeter * height) plus ceiling area.
          </p>
          <p className="leading-relaxed">
            - <strong>Flooring cost</strong> is direct surface square footage (width * depth).
          </p>
          <p className="leading-relaxed">
            - <strong>Labor overhead</strong> is estimated at a standard 20% installer fee on top of assets.
          </p>
        </div>
      </div>

    </div>
  );
};

export default Budget;
