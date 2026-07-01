import React, { useState, useRef, useEffect } from 'react';
import { useHouse } from '../context/HouseContext';
import { motion, AnimatePresence } from 'framer-motion';
import { furnitureCatalog } from '../data/furniture';
import { flooringCatalog } from '../data/flooring';
import { wallColors, colorThemes } from '../data/colors';
import { roomTemplates } from '../data/roomTemplates';
import { 
  FiPlus, FiTrash2, FiRotateCw, FiMaximize2, FiMaximize, 
  FiGrid, FiSliders, FiList, FiCheck, FiSearch, 
  FiAlertCircle, FiChevronRight, FiChevronLeft
} from 'react-icons/fi';

const Designer = () => {
  const {
    projects,
    currentProject,
    selectedRoomId,
    setSelectedRoomId,
    selectedRoom,
    addRoom,
    updateRoom,
    deleteRoom,
    addFurniture,
    updateFurniture,
    removeFurniture,
    currentRoomSuggestions
  } = useHouse();

  // Navigation / Tabs state
  const [leftTab, setLeftTab] = useState('rooms'); // rooms | studios
  const [rightTab, setRightTab] = useState('furniture'); // furniture | suggestions
  const [furnitureSearch, setFurnitureSearch] = useState('');
  const [furnCategory, setFurnCategory] = useState('All');

  // Interactive Room Creator states
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomType, setNewRoomType] = useState('Living Room');
  const [newRoomWidth, setNewRoomWidth] = useState(14);
  const [newRoomLength, setNewRoomLength] = useState(12);
  const [newRoomHeight, setNewRoomHeight] = useState(9);
  const [newRoomFloor, setNewRoomFloor] = useState('floor_wood_oak');
  const [newRoomColor, setNewRoomColor] = useState('#F9F6F0');

  // Canvas scaling & Pointer Drag States
  const canvasContainerRef = useRef(null);
  const canvasRef = useRef(null);
  const [scale, setScale] = useState(30); // pixels per foot
  const [selectedFurnitureId, setSelectedFurnitureId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 }); // offset in feet from furniture center

  // Re-calculate scale dynamically to fit container
  useEffect(() => {
    if (!selectedRoom || !canvasContainerRef.current) return;

    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        const padding = 60;
        const scaleX = (width - padding) / selectedRoom.width;
        const scaleY = (height - padding) / selectedRoom.length;
        setScale(Math.min(scaleX, scaleY));
      }
    });

    resizeObserver.observe(canvasContainerRef.current);
    return () => resizeObserver.disconnect();
  }, [selectedRoom]);

  // Handle room template preset selection
  const handleTemplateSelect = (templateType) => {
    const template = roomTemplates.find(t => t.type === templateType);
    if (!template) return;
    setNewRoomName(template.name);
    setNewRoomType(template.type);
    setNewRoomWidth(template.width);
    setNewRoomLength(template.length);
    setNewRoomHeight(template.height);
    setNewRoomFloor(template.floorType);
    setNewRoomColor(template.wallColor);
  };

  const handleCreateRoomSubmit = (e) => {
    e.preventDefault();
    addRoom({
      name: newRoomName || `${newRoomType} Space`,
      type: newRoomType,
      width: newRoomWidth,
      length: newRoomLength,
      height: newRoomHeight,
      floorType: newRoomFloor,
      wallColor: newRoomColor
    });
    setShowCreateRoom(false);
    // Reset form fields
    setNewRoomName('');
  };

  // --- INTERACTIVE CANVAS DRAG FUNCTIONS ---

  const handleCanvasPointerDown = (e) => {
    if (!selectedRoom || !canvasRef.current) return;
    
    // Clear selection if clicking the canvas background
    if (e.target === canvasRef.current) {
      setSelectedFurnitureId(null);
      return;
    }
  };

  const handleFurniturePointerDown = (e, placedItem) => {
    e.stopPropagation();
    setSelectedFurnitureId(placedItem.id);
    setIsDragging(true);

    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    
    // Pointer coordinate relative to canvas in pixels
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;
    
    // Convert pointer coordinate to feet
    const pointerXFeet = pointerX / scale;
    const pointerYFeet = pointerY / scale;

    // Offset between furniture center and pointer position in feet
    setDragOffset({
      x: pointerXFeet - placedItem.x,
      y: pointerYFeet - placedItem.y
    });
  };

  const handleCanvasPointerMove = (e) => {
    if (!isDragging || !selectedFurnitureId || !selectedRoom || !canvasRef.current) return;

    const placedItem = selectedRoom.furniture.find(f => f.id === selectedFurnitureId);
    const catalogItem = furnitureCatalog.find(c => c.id === placedItem.catalogId);
    if (!placedItem || !catalogItem) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;

    // Projected new coordinates in feet
    let newXFeet = (pointerX / scale) - dragOffset.x;
    let newYFeet = (pointerY / scale) - dragOffset.y;

    // Snap to 0.5 foot increments (makes alignment extremely satisfying!)
    newXFeet = Math.round(newXFeet * 2) / 2;
    newYFeet = Math.round(newYFeet * 2) / 2;

    // Calculate bounding limits for clamping
    // Using simple unrotated sizing bounding footprint
    const itemW = catalogItem.width * placedItem.scaleX;
    const itemL = catalogItem.length * placedItem.scaleY;

    // Clamp coordinates inside walls
    const minX = itemW / 2;
    const maxX = selectedRoom.width - (itemW / 2);
    const minY = itemL / 2;
    const maxY = selectedRoom.length - (itemL / 2);

    newXFeet = Math.max(minX, Math.min(newXFeet, maxX));
    newYFeet = Math.max(minY, Math.min(newYFeet, maxY));

    // Update in Context state
    updateFurniture(selectedRoom.id, selectedFurnitureId, { x: newXFeet, y: newYFeet });
  };

  const handleCanvasPointerUp = () => {
    setIsDragging(false);
  };

  const selectedFurniture = selectedRoom?.furniture.find(f => f.id === selectedFurnitureId) || null;
  const selectedCatalogItem = selectedFurniture ? furnitureCatalog.find(c => c.id === selectedFurniture.catalogId) : null;

  // Filter furniture list
  const filteredFurniture = furnitureCatalog.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(furnitureSearch.toLowerCase());
    const matchesCategory = furnCategory === 'All' || item.category === furnCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-24 pb-6 px-4 md:px-8 max-w-7xl mx-auto min-h-screen flex flex-col lg:flex-row gap-6">
      
      {/* 1. LEFT PANEL (ROOMS, COLOR STUDIO, FLOORING STUDIO) */}
      <div className="w-full lg:w-[320px] flex flex-col space-y-4 flex-shrink-0">
        
        {/* Tab Selector */}
        <div className="flex bg-slate-900/60 p-1.5 rounded-2xl border border-white/5">
          <button
            onClick={() => setLeftTab('rooms')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              leftTab === 'rooms' ? 'bg-brand-indigo text-white shadow-neon-indigo' : 'text-slate-400 hover:text-white'
            }`}
          >
            Room Selector
          </button>
          <button
            onClick={() => {
              if (selectedRoomId) setLeftTab('studios');
            }}
            disabled={!selectedRoomId}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
              leftTab === 'studios' ? 'bg-brand-indigo text-white shadow-neon-indigo' : 'text-slate-400 hover:text-white'
            }`}
          >
            Material Studios
          </button>
        </div>

        {/* Tab 1: Rooms list */}
        {leftTab === 'rooms' && (
          <div className="glass-panel rounded-2xl p-5 border border-white/5 space-y-4 flex-grow flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold text-sm text-slate-200">Current Rooms</h3>
                <button
                  onClick={() => setShowCreateRoom(true)}
                  className="p-1.5 rounded-lg bg-brand-indigo/15 hover:bg-brand-indigo text-brand-cyan hover:text-white text-xs border border-brand-indigo/20 transition-all flex items-center space-x-1"
                >
                  <FiPlus />
                  <span>Add</span>
                </button>
              </div>

              {/* Rooms scroll list */}
              <div className="space-y-2.5 max-h-[300px] lg:max-h-[360px] overflow-y-auto pr-1">
                {currentProject?.rooms.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6">No rooms created yet.</p>
                ) : (
                  currentProject?.rooms.map(r => (
                    <div
                      key={r.id}
                      onClick={() => {
                        setSelectedRoomId(r.id);
                        setSelectedFurnitureId(null);
                      }}
                      className={`p-3.5 rounded-xl border cursor-pointer flex justify-between items-center transition-all ${
                        r.id === selectedRoomId 
                          ? 'border-brand-cyan bg-slate-900/60 shadow-neon-cyan/10' 
                          : 'border-white/5 bg-slate-900/25 hover:border-white/10'
                      }`}
                    >
                      <div>
                        <span className="block text-xs font-bold text-slate-200 truncate max-w-[150px]">{r.name}</span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {r.width}' x {r.length}' x {r.height}'
                        </span>
                      </div>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteRoom(r.id);
                        }}
                        className="p-1.5 rounded-lg bg-slate-800/60 hover:bg-red-950/60 text-slate-400 hover:text-red-400 border border-white/5 transition-all"
                        title="Delete Room"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Room size modifier (Interactive!) */}
            {selectedRoom && (
              <div className="pt-4 border-t border-white/5 space-y-3">
                <h4 className="text-xs font-bold text-slate-300 flex items-center">
                  <FiSliders className="mr-1.5 text-brand-cyan" />
                  <span>Resize Selected Room</span>
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-[10px] text-slate-500 block mb-1">Width (ft)</label>
                    <input
                      type="number"
                      min="8"
                      max="30"
                      value={selectedRoom.width}
                      onChange={(e) => updateRoom(selectedRoom.id, { width: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-brand-cyan text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 block mb-1">Length (ft)</label>
                    <input
                      type="number"
                      min="8"
                      max="30"
                      value={selectedRoom.length}
                      onChange={(e) => updateRoom(selectedRoom.id, { length: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-brand-cyan text-slate-100"
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* Tab 2: Material Studios (Color & Flooring) */}
        {leftTab === 'studios' && selectedRoom && (
          <div className="glass-panel rounded-2xl p-5 border border-white/5 space-y-5 flex-grow overflow-y-auto max-h-[500px]">
            
            {/* Color Studio Wall Paint Preset Selector */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-200">Color Studio presets</h4>
              <div className="grid grid-cols-5 gap-2">
                {wallColors.map(color => (
                  <button
                    key={color.hex}
                    onClick={() => updateRoom(selectedRoom.id, { wallColor: color.hex })}
                    className={`w-9 h-9 rounded-lg border-2 transition-all relative group flex items-center justify-center`}
                    style={{ backgroundColor: color.hex }}
                    title={`${color.name} ($${color.pricePerSqFt}/sqft)`}
                  >
                    {selectedRoom.wallColor === color.hex && (
                      <FiCheck className={`w-4 h-4 ${color.hex === '#FFFFFF' ? 'text-black' : 'text-white'}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Predicted Theme Palettes */}
            <div className="space-y-2 pt-3 border-t border-white/5">
              <h4 className="text-xs font-bold text-slate-200">Suggested Theme Palettes</h4>
              <div className="space-y-2">
                {colorThemes.map(t => (
                  <button
                    key={t.id}
                    onClick={() => updateRoom(selectedRoom.id, {
                      wallColor: t.wallColor,
                      ceilingColor: t.ceilingColor,
                      doorColor: t.doorColor,
                      windowColor: t.windowColor
                    })}
                    className="w-full p-2.5 rounded-xl bg-slate-900/50 hover:bg-slate-900 border border-white/5 flex flex-col text-left text-[10px] space-y-1.5 transition-all"
                  >
                    <span className="font-semibold text-slate-300">{t.name}</span>
                    <div className="flex space-x-1.5">
                      <div className="w-4 h-4 rounded border border-white/10" style={{ backgroundColor: t.wallColor }} title="Walls"></div>
                      <div className="w-4 h-4 rounded border border-white/10" style={{ backgroundColor: t.ceilingColor }} title="Ceiling"></div>
                      <div className="w-4 h-4 rounded border border-white/10" style={{ backgroundColor: t.doorColor }} title="Trim/Door"></div>
                      <div className="w-4 h-4 rounded border border-white/10" style={{ backgroundColor: t.windowColor }} title="Window"></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Flooring Studio Material library */}
            <div className="space-y-3 pt-3 border-t border-white/5">
              <h4 className="text-xs font-bold text-slate-200">Flooring Studio library</h4>
              <div className="space-y-2">
                {flooringCatalog.map(material => (
                  <button
                    key={material.id}
                    onClick={() => updateRoom(selectedRoom.id, { floorType: material.id })}
                    className={`w-full p-3 rounded-xl border flex items-center justify-between text-left transition-all ${
                      selectedRoom.floorType === material.id 
                        ? 'border-brand-cyan bg-slate-900/60' 
                        : 'border-white/5 bg-slate-900/25 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg border border-white/10 flex-shrink-0" style={{ backgroundColor: material.color }}></div>
                      <div>
                        <span className="block text-xs font-semibold text-slate-300">{material.name}</span>
                        <span className="text-[9px] text-slate-500">${material.pricePerSqFt.toFixed(2)}/sq.ft.</span>
                      </div>
                    </div>
                    {selectedRoom.floorType === material.id && (
                      <FiCheck className="text-brand-cyan w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* 2. CENTER AREA (ROOM WORKSPACE GRID CANVAS) */}
      <div 
        ref={canvasContainerRef}
        className="flex-grow glass-panel rounded-2xl border border-white/5 flex flex-col justify-between overflow-hidden min-h-[500px] h-[550px] lg:h-auto relative"
      >
        {/* Canvas Toolbar Info */}
        <div className="p-4 border-b border-white/5 bg-slate-900/20 flex justify-between items-center z-10 no-print">
          {selectedRoom ? (
            <div>
              <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-wider">{selectedRoom.type} Layout</span>
              <h2 className="font-display font-bold text-base text-white">{selectedRoom.name}</h2>
            </div>
          ) : (
            <h2 className="font-display font-bold text-sm text-slate-400">No active room selected.</h2>
          )}
          
          {selectedRoom && (
            <span className="text-xs font-mono text-slate-400 bg-slate-900/80 border border-white/10 px-3 py-1 rounded-lg">
              Grid: {selectedRoom.width}' x {selectedRoom.length}' (1sq = 1ft)
            </span>
          )}
        </div>

        {/* Visual 2D grid canvas viewport */}
        <div className="flex-grow flex items-center justify-center p-4 relative bg-slate-950/20 overflow-auto">
          {selectedRoom ? (
            <div
              ref={canvasRef}
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerLeave={handleCanvasPointerUp}
              className="grid-bg-lines relative border-2 border-brand-indigo/35 shadow-2xl overflow-hidden rounded-lg transition-all duration-300"
              style={{
                width: `${selectedRoom.width * scale}px`,
                height: `${selectedRoom.length * scale}px`,
                backgroundColor: selectedRoom.floorType 
                  ? flooringCatalog.find(f => f.id === selectedRoom.floorType)?.color || '#111827'
                  : '#111827',
                backgroundSize: `${scale}px ${scale}px` // dynamic grid squares matching scaling
              }}
            >
              {/* Wall paint visual indicator border overlay */}
              <div 
                className="absolute inset-0 border-4 border-slate-900/80 pointer-events-none"
                style={{ borderColor: selectedRoom.wallColor }}
              ></div>

              {/* RENDER PLACED FURNITURE BLOCKS */}
              {selectedRoom.furniture.map(placed => {
                const catalog = furnitureCatalog.find(c => c.id === placed.catalogId);
                if (!catalog) return null;

                const isSelected = placed.id === selectedFurnitureId;
                
                // Display bounding box sizes in pixels
                const itemW = catalog.width * placed.scaleX;
                const itemL = catalog.length * placed.scaleY;

                return (
                  <div
                    key={placed.id}
                    onPointerDown={(e) => handleFurniturePointerDown(e, placed)}
                    className={`absolute rounded-md cursor-move select-none flex flex-col items-center justify-center border transition-all duration-75 text-center ${
                      isSelected
                        ? 'border-brand-cyan bg-brand-cyan/20 ring-2 ring-brand-cyan/40 shadow-neon-cyan/20 z-20'
                        : 'border-white/10 bg-slate-800/80 text-slate-300 hover:border-brand-indigo shadow-md z-10'
                    }`}
                    style={{
                      left: `${(placed.x - itemW / 2) * scale}px`,
                      top: `${(placed.y - itemL / 2) * scale}px`,
                      width: `${itemW * scale}px`,
                      height: `${itemL * scale}px`,
                      transform: `rotate(${placed.rotation}deg)`
                    }}
                  >
                    {/* Render symbol layout text */}
                    <span className="text-[8px] sm:text-[10px] font-bold leading-tight truncate px-1 max-w-full">
                      {catalog.name.split(' ')[0]}
                    </span>
                    <span className="text-[7px] text-slate-400 font-mono hidden sm:inline-block">
                      {itemW.toFixed(1)}' x {itemL.toFixed(1)}'
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center space-y-4 max-w-sm">
              <FiGrid className="w-12 h-12 text-slate-600 mx-auto animate-pulse" />
              <p className="text-sm text-slate-400">
                To start designing, select an existing room from the left manager tab, or create a brand new room layout.
              </p>
              <button
                onClick={() => setShowCreateRoom(true)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple text-white text-xs font-semibold shadow-neon-indigo"
              >
                Create Room Layout
              </button>
            </div>
          )}
        </div>

        {/* Selected Furniture controls bar overlay (Dynamic bottom panel) */}
        <AnimatePresence>
          {selectedFurniture && selectedCatalogItem && (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="p-4 border-t border-white/5 bg-slate-900/90 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4 z-10 no-print"
            >
              <div className="text-left w-full sm:w-auto">
                <span className="text-[9px] uppercase font-bold tracking-wider text-brand-cyan">Selected Asset</span>
                <h4 className="font-display font-semibold text-xs text-white">{selectedCatalogItem.name}</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  Coords: X:{selectedFurniture.x.toFixed(1)}ft, Y:{selectedFurniture.y.toFixed(1)}ft
                </p>
              </div>

              {/* Control Sliders & Actions */}
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                {/* 1. Rotation control */}
                <div className="flex items-center space-x-2 text-xs">
                  <FiRotateCw className="text-slate-400" />
                  <span className="text-slate-500">Rot:</span>
                  <button
                    onClick={() => {
                      const nextRot = (selectedFurniture.rotation + 90) % 360;
                      updateFurniture(selectedRoom.id, selectedFurnitureId, { rotation: nextRot });
                    }}
                    className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 font-bold border border-white/5 rounded"
                  >
                    +90°
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="345"
                    step="15"
                    value={selectedFurniture.rotation}
                    onChange={(e) => updateFurniture(selectedRoom.id, selectedFurnitureId, { rotation: Number(e.target.value) })}
                    className="w-16 h-1 bg-slate-800 rounded appearance-none cursor-pointer accent-brand-cyan"
                  />
                  <span className="font-mono text-slate-300 text-[10px]">{selectedFurniture.rotation}°</span>
                </div>

                {/* 2. Scale control */}
                <div className="flex items-center space-x-2 text-xs">
                  <FiMaximize2 className="text-slate-400" />
                  <span className="text-slate-500">Scale:</span>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={selectedFurniture.scaleX}
                    onChange={(e) => updateFurniture(selectedRoom.id, selectedFurnitureId, { 
                      scaleX: Number(e.target.value),
                      scaleY: Number(e.target.value) // scale uniformly
                    })}
                    className="w-16 h-1 bg-slate-800 rounded appearance-none cursor-pointer accent-brand-purple"
                  />
                  <span className="font-mono text-slate-300 text-[10px]">{selectedFurniture.scaleX.toFixed(1)}x</span>
                </div>

                {/* 3. Delete action */}
                <button
                  onClick={() => {
                    removeFurniture(selectedRoom.id, selectedFurnitureId);
                    setSelectedFurnitureId(null);
                  }}
                  className="flex items-center space-x-1 py-1.5 px-3 rounded-lg bg-red-950/40 hover:bg-red-900/30 text-red-400 hover:text-red-300 border border-red-900/20 text-[10px] font-bold transition-colors ml-auto sm:ml-0"
                >
                  <FiTrash2 />
                  <span>Remove</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* 3. RIGHT PANEL (FURNITURE LIBRARY CATALOG & SUGGESTIONS) */}
      <div className="w-full lg:w-[340px] flex flex-col space-y-4 flex-shrink-0">
        
        {/* Tab Selector */}
        <div className="flex bg-slate-900/60 p-1.5 rounded-2xl border border-white/5">
          <button
            onClick={() => setRightTab('furniture')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              rightTab === 'furniture' ? 'bg-brand-indigo text-white shadow-neon-indigo' : 'text-slate-400 hover:text-white'
            }`}
          >
            Furniture Library
          </button>
          <button
            onClick={() => setRightTab('suggestions')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              rightTab === 'suggestions' ? 'bg-brand-indigo text-white shadow-neon-indigo' : 'text-slate-400 hover:text-white'
            }`}
          >
            Smart Suggestions
          </button>
        </div>

        {/* Tab 1: Furniture catalog search & layout */}
        {rightTab === 'furniture' && (
          <div className="glass-panel rounded-2xl p-5 border border-white/5 space-y-4 flex-grow flex flex-col overflow-hidden max-h-[500px]">
            
            {/* Search and filters */}
            <div className="space-y-2">
              <div className="relative">
                <FiSearch className="absolute top-3 left-3.5 text-slate-500" />
                <input
                  type="text"
                  value={furnitureSearch}
                  onChange={(e) => setFurnitureSearch(e.target.value)}
                  placeholder="Search catalog furniture..."
                  className="w-full bg-slate-950 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-brand-cyan"
                />
              </div>

              {/* Categories horizontally */}
              <div className="flex space-x-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
                {['All', 'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Decoration'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFurnCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold flex-shrink-0 transition-all border ${
                      furnCategory === cat 
                        ? 'bg-brand-cyan/20 border-brand-cyan text-brand-cyan' 
                        : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Filtered list of models */}
            <div className="flex-grow overflow-y-auto space-y-2.5 pr-1">
              {filteredFurniture.map(item => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-slate-900/35 border border-white/5 flex items-center justify-between text-left"
                >
                  <div>
                    <span className="block text-xs font-bold text-slate-200">{item.name}</span>
                    <span className="text-[10px] text-slate-500 leading-normal">
                      Size: {item.width}' x {item.length}' | ${item.price.toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (!selectedRoomId) return;
                      // Place in approximate center of room
                      const centerC = {
                        x: Math.round((selectedRoom.width / 2) * 2) / 2,
                        y: Math.round((selectedRoom.length / 2) * 2) / 2
                      };
                      addFurniture(selectedRoom.id, item.id, centerC.x, centerC.y);
                    }}
                    disabled={!selectedRoomId}
                    className="px-3 py-1.5 rounded-lg bg-brand-cyan/15 hover:bg-brand-cyan border border-brand-cyan/20 text-brand-cyan hover:text-white text-[10px] font-bold disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    Place
                  </button>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Tab 2: Smart suggestions panel */}
        {rightTab === 'suggestions' && (
          <div className="glass-panel rounded-2xl p-5 border border-white/5 space-y-4 flex-grow overflow-y-auto max-h-[500px]">
            <h3 className="font-display font-bold text-sm text-slate-200 flex items-center">
              <FiAlertCircle className="mr-1.5 text-brand-cyan" />
              <span>Smart Suggestions</span>
            </h3>

            <div className="space-y-3.5">
              {currentRoomSuggestions.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">
                  Select a room and start placing furniture, paint walls, or select floors to generate design pointers.
                </p>
              ) : (
                currentRoomSuggestions.map((sug, idx) => {
                  let alertClass = 'bg-brand-indigo/10 border-brand-indigo/20 text-brand-cyan';
                  if (sug.type === 'danger') alertClass = 'bg-red-950/20 border-red-900/30 text-red-400';
                  if (sug.type === 'warning') alertClass = 'bg-amber-950/20 border-amber-900/30 text-amber-400';
                  if (sug.type === 'success') alertClass = 'bg-emerald-950/20 border-emerald-900/30 text-emerald-400';

                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-xs leading-relaxed ${alertClass}`}
                    >
                      {sug.message}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

      </div>

      {/* --- CREATE ROOM POPUP MODAL --- */}
      <AnimatePresence>
        {showCreateRoom && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCreateRoom(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg glass-panel rounded-2xl border border-white/10 p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div>
                <h3 className="font-display font-bold text-lg text-white">Create New Room</h3>
                <p className="text-xs text-slate-400 mt-1">Configure layout size details or load standard templates.</p>
              </div>

              {/* Template shortcuts */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Quick Templates</span>
                <div className="flex flex-wrap gap-2">
                  {['Bedroom', 'Living Room', 'Kitchen', 'Bathroom'].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleTemplateSelect(type)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/5 hover:border-brand-cyan text-xs text-slate-300 font-medium transition-colors"
                    >
                      {type} Preset
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleCreateRoomSubmit} className="space-y-4">
                
                {/* Name & Type */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium">Room Name</label>
                    <input
                      type="text"
                      required
                      value={newRoomName}
                      onChange={(e) => setNewRoomName(e.target.value)}
                      placeholder="e.g. Master Suite Bedroom"
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-brand-cyan"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium">Room Type</label>
                    <select
                      value={newRoomType}
                      onChange={(e) => setNewRoomType(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-brand-cyan"
                    >
                      {['Bedroom', 'Living Room', 'Kitchen', 'Bathroom', 'Office', 'Balcony', 'Garden', 'Dining Room'].map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Dimensions (W, L, H) */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium">Width (ft: 8-30)</label>
                    <input
                      type="number"
                      required
                      min="8"
                      max="30"
                      value={newRoomWidth}
                      onChange={(e) => setNewRoomWidth(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-brand-cyan"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium">Length (ft: 8-30)</label>
                    <input
                      type="number"
                      required
                      min="8"
                      max="30"
                      value={newRoomLength}
                      onChange={(e) => setNewRoomLength(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-brand-cyan"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium">Height (ft: 8-15)</label>
                    <input
                      type="number"
                      required
                      min="8"
                      max="15"
                      value={newRoomHeight}
                      onChange={(e) => setNewRoomHeight(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-brand-cyan"
                    />
                  </div>
                </div>

                {/* Initial Paint & Flooring */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium">Initial Wall Paint</label>
                    <select
                      value={newRoomColor}
                      onChange={(e) => setNewRoomColor(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-brand-cyan"
                    >
                      {wallColors.map(c => (
                        <option key={c.hex} value={c.hex}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-medium">Initial Flooring</label>
                    <select
                      value={newRoomFloor}
                      onChange={(e) => setNewRoomFloor(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-brand-cyan"
                    >
                      {flooringCatalog.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="pt-4 flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowCreateRoom(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple hover:brightness-110 text-white text-xs font-semibold transition-all shadow-neon-indigo"
                  >
                    Add Room Layout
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

export default Designer;
