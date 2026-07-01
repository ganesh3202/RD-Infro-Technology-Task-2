import React from 'react';
import { useHouse } from '../context/HouseContext';
import { motion } from 'framer-motion';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';
import { FiTrendingUp, FiActivity, FiDollarSign, FiGrid, FiBox } from 'react-icons/fi';
import { flooringCatalog } from '../data/flooring';

// Register ChartJS elements
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title
);

const Analytics = () => {
  const { currentProject, currentProjectCosts } = useHouse();

  if (!currentProject || currentProject.rooms.length === 0) {
    return (
      <div className="pt-32 pb-16 px-4 max-w-4xl mx-auto min-h-screen text-center flex flex-col items-center justify-center space-y-4">
        <FiActivity className="w-16 h-16 text-slate-600 animate-pulse" />
        <h2 className="font-display font-bold text-xl text-white">No Analytics Data Available</h2>
        <p className="text-slate-400 text-sm max-w-md">
          Please add rooms and place furniture inside the designer canvas to generate interactive stats reports.
        </p>
      </div>
    );
  }

  const rooms = currentProject.rooms;
  const costs = currentProjectCosts;

  // KPIs
  const totalCost = costs.total;
  const budgetLimit = currentProject.budgetLimit;
  const roomCount = rooms.length;
  const totalFurniture = rooms.reduce((sum, r) => sum + r.furniture.length, 0);
  const avgRoomArea = Math.round(
    rooms.reduce((sum, r) => sum + r.width * r.length, 0) / roomCount
  );

  // --- CHART 1: Cost distribution (Doughnut) ---
  const costChartData = {
    labels: ['Paint', 'Flooring', 'Furniture', 'Electrical', 'Decor', 'Labor'],
    datasets: [
      {
        data: [costs.paint, costs.flooring, costs.furniture, costs.electrical, costs.decoration, costs.labor],
        backgroundColor: [
          'rgba(99, 102, 241, 0.7)',  // Indigo
          'rgba(168, 85, 247, 0.7)',  // Purple
          'rgba(6, 182, 212, 0.7)',   // Cyan
          'rgba(245, 158, 11, 0.7)',  // Amber
          'rgba(236, 72, 153, 0.7)',  // Pink
          'rgba(16, 185, 129, 0.7)'   // Emerald
        ],
        borderColor: ['#6366F1', '#A855F7', '#06B6D4', '#F59E0B', '#EC4899', '#10B930'],
        borderWidth: 1.5
      }
    ]
  };

  // --- CHART 2: Room Area Comparison (Vertical Bar) ---
  const areaChartData = {
    labels: rooms.map(r => r.name),
    datasets: [
      {
        label: 'Area (sq. ft.)',
        data: rooms.map(r => r.width * r.length),
        backgroundColor: 'rgba(99, 102, 241, 0.65)',
        borderColor: '#6366F1',
        borderWidth: 1,
        borderRadius: 6
      }
    ]
  };

  // --- CHART 3: Furniture density per room (Vertical Bar) ---
  const densityChartData = {
    labels: rooms.map(r => r.name),
    datasets: [
      {
        label: 'Furniture Placed',
        data: rooms.map(r => r.furniture.length),
        backgroundColor: 'rgba(168, 85, 247, 0.65)',
        borderColor: '#A855F7',
        borderWidth: 1,
        borderRadius: 6
      }
    ]
  };

  // --- CHART 4: Flooring usage tally (Horizontal Bar) ---
  const floorTypesData = {};
  flooringCatalog.forEach(f => {
    floorTypesData[f.id] = { name: f.name, area: 0 };
  });

  rooms.forEach(r => {
    const area = r.width * r.length;
    if (floorTypesData[r.floorType]) {
      floorTypesData[r.floorType].area += area;
    }
  });

  const activeFloors = Object.values(floorTypesData).filter(item => item.area > 0);

  const flooringChartData = {
    labels: activeFloors.map(f => f.name),
    datasets: [
      {
        label: 'Area Covered (sq. ft.)',
        data: activeFloors.map(f => f.area),
        backgroundColor: 'rgba(6, 182, 212, 0.65)',
        borderColor: '#06B6D4',
        borderWidth: 1,
        borderRadius: 6
      }
    ]
  };

  const chartOptions = (title) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#94A3B8',
          font: { family: 'Inter', size: 10 }
        }
      },
      title: {
        display: false
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94A3B8', font: { family: 'Inter', size: 10 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94A3B8', font: { family: 'Inter', size: 10 } }
      }
    }
  });

  const horizontalChartOptions = {
    ...chartOptions(),
    indexAxis: 'y'
  };

  return (
    <div className="pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* Page Title */}
      <div className="mb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-brand-cyan">Analytical Breakdown</span>
        <h1 className="font-display font-extrabold text-3xl text-white mt-1">Analytics Dashboard</h1>
        <p className="text-sm text-slate-400">Statistical visual summaries of your current house design layout.</p>
      </div>

      {/* KPIs banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="glass-panel rounded-xl p-5 border border-white/5 flex items-center space-x-4">
          <div className="p-3 bg-brand-indigo/15 text-brand-indigo rounded-xl">
            <FiDollarSign className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Spent Ratio</span>
            <span className="text-sm md:text-base font-bold text-white">
              ${totalCost.toLocaleString()} / ${budgetLimit.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 border border-white/5 flex items-center space-x-4">
          <div className="p-3 bg-brand-purple/15 text-brand-purple rounded-xl">
            <FiGrid className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Rooms Total</span>
            <span className="text-sm md:text-base font-bold text-white">{roomCount}</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 border border-white/5 flex items-center space-x-4">
          <div className="p-3 bg-brand-cyan/15 text-brand-cyan rounded-xl">
            <FiBox className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Total Items</span>
            <span className="text-sm md:text-base font-bold text-white">{totalFurniture}</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-5 border border-white/5 flex items-center space-x-4">
          <div className="p-3 bg-emerald-400/15 text-emerald-400 rounded-xl">
            <FiTrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Avg Room Area</span>
            <span className="text-sm md:text-base font-bold text-white">{avgRoomArea} sq. ft.</span>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Cost distribution */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col">
          <h3 className="font-display font-bold text-base text-slate-200 mb-6 flex items-center justify-between">
            <span>Cost Categories Breakdown</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Doughnut</span>
          </h3>
          <div className="h-72 relative flex-grow">
            <Doughnut 
              data={costChartData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'right',
                    labels: { color: '#94A3B8', font: { family: 'Inter', size: 10 } }
                  }
                }
              }} 
            />
          </div>
        </div>

        {/* Chart 2: Room areas */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col">
          <h3 className="font-display font-bold text-base text-slate-200 mb-6 flex items-center justify-between">
            <span>Room Area Comparison</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Bar Chart</span>
          </h3>
          <div className="h-72 relative flex-grow">
            <Bar data={areaChartData} options={chartOptions('Room Area sizes')} />
          </div>
        </div>

        {/* Chart 3: Furniture Count density */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col">
          <h3 className="font-display font-bold text-base text-slate-200 mb-6 flex items-center justify-between">
            <span>Furniture Density by Room</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Bar Chart</span>
          </h3>
          <div className="h-72 relative flex-grow">
            <Bar data={densityChartData} options={chartOptions('Furniture items placed')} />
          </div>
        </div>

        {/* Chart 4: Flooring usage square footage */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col">
          <h3 className="font-display font-bold text-base text-slate-200 mb-6 flex items-center justify-between">
            <span>Flooring Material Allocation</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Horizontal Bar</span>
          </h3>
          <div className="h-72 relative flex-grow">
            {activeFloors.length === 0 ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-500">
                No flooring configurations compiled yet.
              </div>
            ) : (
              <Bar data={flooringChartData} options={horizontalChartOptions} />
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default Analytics;
