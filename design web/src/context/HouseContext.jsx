import React, { createContext, useContext, useState, useEffect } from 'react';
import { furnitureCatalog } from '../data/furniture';
import { flooringCatalog } from '../data/flooring';
import { wallColors } from '../data/colors';
import { roomTemplates } from '../data/roomTemplates';

const HouseContext = createContext();

// Default project setup to wow the user immediately
const createDefaultProject = () => {
  return {
    id: 'project_default',
    name: 'My Dream Home',
    budgetLimit: 50000,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    rooms: [],
    notes: 'A blank canvas project for designing your dream house.'
  };
};

export const HouseProvider = ({ children }) => {
  // Theme state
  const [theme, setThemeState] = useState(() => {
    const savedTheme = localStorage.getItem('dream_house_theme');
    return savedTheme || 'dark';
  });

  // Projects state
  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem('dream_house_projects');
    if (savedProjects) {
      try {
        const parsed = JSON.parse(savedProjects);
        // Filter out the old shoreline villa demo project to ensure a clean slate
        const filtered = parsed.filter(p => p.name !== 'Luxury Shoreline Villa');
        if (filtered.length > 0) {
          return filtered;
        }
      } catch (e) {
        console.error("Error loading projects from localStorage", e);
      }
    }
    return [createDefaultProject()];
  });

  // Current active project ID
  const [currentProjectId, setCurrentProjectId] = useState(() => {
    const savedId = localStorage.getItem('dream_house_current_project_id');
    return savedId || 'project_default';
  });

  // Selected room ID for visual designing
  const [selectedRoomId, setSelectedRoomId] = useState(() => {
    const savedRoomId = localStorage.getItem('dream_house_selected_room_id');
    return savedRoomId || '';
  });

  // Sync theme with HTML tag
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('dream_house_theme', theme);
  }, [theme]);

  // Sync projects and selection with Local Storage
  useEffect(() => {
    localStorage.setItem('dream_house_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('dream_house_current_project_id', currentProjectId);
    // Auto-select room if current room is invalid or blank
    const project = projects.find(p => p.id === currentProjectId);
    if (project && project.rooms.length > 0) {
      const roomExists = project.rooms.some(r => r.id === selectedRoomId);
      if (!roomExists) {
        setSelectedRoomId(project.rooms[0].id);
      }
    } else {
      setSelectedRoomId('');
    }
  }, [currentProjectId, projects, selectedRoomId]);

  useEffect(() => {
    if (selectedRoomId) {
      localStorage.setItem('dream_house_selected_room_id', selectedRoomId);
    }
  }, [selectedRoomId]);

  // Theme toggle helper
  const toggleTheme = () => {
    setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Helper to fetch current active project
  const currentProject = projects.find(p => p.id === currentProjectId) || projects[0];

  // Helper to fetch active room
  const selectedRoom = currentProject?.rooms.find(r => r.id === selectedRoomId) || currentProject?.rooms[0] || null;

  // Update timestamps and save project list helper
  const updateProjectInState = (projectId, updatedFields) => {
    setProjects(prevProjects =>
      prevProjects.map(proj =>
        proj.id === projectId
          ? { ...proj, ...updatedFields, updatedAt: new Date().toISOString() }
          : proj
      )
    );
  };

  // Project managers
  const createProject = (name, budgetLimit) => {
    const newProject = {
      id: `project_${Date.now()}`,
      name: name || 'New Project Design',
      budgetLimit: Number(budgetLimit) || 30000,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      rooms: [],
      notes: ''
    };
    setProjects(prev => [...prev, newProject]);
    setCurrentProjectId(newProject.id);
    setSelectedRoomId('');
  };

  const deleteProject = (id) => {
    if (projects.length <= 1) {
      // Re-create a default project if deleting the last project
      const freshDefault = createDefaultProject();
      setProjects([freshDefault]);
      setCurrentProjectId(freshDefault.id);
      setSelectedRoomId(freshDefault.rooms[0]?.id || '');
      return;
    }
    const remaining = projects.filter(p => p.id !== id);
    setProjects(remaining);
    if (currentProjectId === id) {
      setCurrentProjectId(remaining[0].id);
      setSelectedRoomId(remaining[0].rooms[0]?.id || '');
    }
  };

  const duplicateProject = (id) => {
    const target = projects.find(p => p.id === id);
    if (!target) return;
    
    // De-couple furniture lists inside cloned rooms
    const clonedRooms = target.rooms.map(room => ({
      ...room,
      id: `room_clone_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      furniture: room.furniture.map(f => ({
        ...f,
        id: `furn_clone_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`
      }))
    }));

    const clone = {
      ...target,
      id: `project_clone_${Date.now()}`,
      name: `${target.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      rooms: clonedRooms
    };

    setProjects(prev => [...prev, clone]);
    setCurrentProjectId(clone.id);
    if (clonedRooms.length > 0) {
      setSelectedRoomId(clonedRooms[0].id);
    }
  };

  const renameProject = (id, newName) => {
    updateProjectInState(id, { name: newName });
  };

  const updateProjectNotes = (id, notes) => {
    updateProjectInState(id, { notes });
  };

  const updateProjectBudgetLimit = (id, limit) => {
    updateProjectInState(id, { budgetLimit: Number(limit) });
  };

  // Room managers
  const addRoom = (roomDetails) => {
    // Room details has name, type, width, length, height, floorType, wallColor
    const starterTemplate = roomTemplates.find(t => t.type === roomDetails.type);
    
    const newRoom = {
      id: `room_${Date.now()}`,
      name: roomDetails.name || `${roomDetails.type} Layout`,
      type: roomDetails.type,
      width: Number(roomDetails.width) || 12,
      length: Number(roomDetails.length) || 10,
      height: Number(roomDetails.height) || 9,
      wallColor: roomDetails.wallColor || '#F9F6F0',
      ceilingColor: '#FFFFFF',
      doorColor: '#D1CBC4',
      windowColor: '#FFFFFF',
      floorType: roomDetails.floorType || 'floor_wood_oak',
      furniture: starterTemplate 
        ? starterTemplate.furniture.map((f, idx) => ({
            id: `furn_new_${Date.now()}_${idx}`,
            catalogId: f.catalogId,
            x: f.x,
            y: f.y,
            rotation: f.rotation,
            scaleX: f.scaleX,
            scaleY: f.scaleY
          }))
        : []
    };

    const updatedRooms = [...currentProject.rooms, newRoom];
    updateProjectInState(currentProjectId, { rooms: updatedRooms });
    setSelectedRoomId(newRoom.id);
  };

  const updateRoom = (roomId, fields) => {
    const updatedRooms = currentProject.rooms.map(room =>
      room.id === roomId ? { ...room, ...fields } : room
    );
    updateProjectInState(currentProjectId, { rooms: updatedRooms });
  };

  const deleteRoom = (roomId) => {
    const updatedRooms = currentProject.rooms.filter(room => room.id !== roomId);
    updateProjectInState(currentProjectId, { rooms: updatedRooms });
    if (selectedRoomId === roomId) {
      setSelectedRoomId(updatedRooms[0]?.id || '');
    }
  };

  // Furniture placement inside active room
  const addFurniture = (roomId, catalogId, x, y) => {
    const catalogItem = furnitureCatalog.find(f => f.id === catalogId);
    if (!catalogItem) return;

    const newFurniture = {
      id: `furn_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      catalogId,
      x: Number(x) || 5.0,
      y: Number(y) || 5.0,
      rotation: 0,
      scaleX: 1,
      scaleY: 1
    };

    const updatedRooms = currentProject.rooms.map(room => {
      if (room.id === roomId) {
        return {
          ...room,
          furniture: [...room.furniture, newFurniture]
        };
      }
      return room;
    });

    updateProjectInState(currentProjectId, { rooms: updatedRooms });
  };

  const updateFurniture = (roomId, furnitureId, updates) => {
    const updatedRooms = currentProject.rooms.map(room => {
      if (room.id === roomId) {
        return {
          ...room,
          furniture: room.furniture.map(f =>
            f.id === furnitureId ? { ...f, ...updates } : f
          )
        };
      }
      return room;
    });

    updateProjectInState(currentProjectId, { rooms: updatedRooms });
  };

  const removeFurniture = (roomId, furnitureId) => {
    const updatedRooms = currentProject.rooms.map(room => {
      if (room.id === roomId) {
        return {
          ...room,
          furniture: room.furniture.filter(f => f.id !== furnitureId)
        };
      }
      return room;
    });

    updateProjectInState(currentProjectId, { rooms: updatedRooms });
  };

  // --- DYNAMIC CALCULATIONS & ESTIMATORS ---

  // Calculate detailed costs for a project
  const getProjectCostReport = (project) => {
    if (!project) return { paint: 0, flooring: 0, furniture: 0, electrical: 0, decoration: 0, labor: 0, total: 0 };

    let paintCost = 0;
    let flooringCost = 0;
    let furnitureCost = 0;
    let electricalCost = 0;
    let decorationCost = 0;

    project.rooms.forEach(room => {
      // 1. Paint area: walls + ceiling
      // Wall Area = 2 * (width + length) * height
      // Ceiling Area = width * length
      const wallArea = 2 * (room.width + room.length) * room.height;
      const ceilingArea = room.width * room.length;
      
      const paintPreset = wallColors.find(c => c.hex === room.wallColor) || wallColors[0];
      const paintRate = paintPreset.pricePerSqFt;
      
      paintCost += wallArea * paintRate;
      paintCost += ceilingArea * 1.10; // Ceilings painted with standard ceiling paint rate ($1.10/sq ft)

      // 2. Flooring Area = width * length
      const floorPreset = flooringCatalog.find(f => f.id === room.floorType) || flooringCatalog[0];
      flooringCost += ceilingArea * floorPreset.pricePerSqFt;

      // 3. Furniture & Decorations
      room.furniture.forEach(placed => {
        const catalogItem = furnitureCatalog.find(item => item.id === placed.catalogId);
        if (catalogItem) {
          const itemCost = catalogItem.price;
          if (catalogItem.category === 'Decoration') {
            decorationCost += itemCost;
          } else {
            furnitureCost += itemCost;
          }
        }
      });

      // 4. Electrical estimate
      // Based on Room Size: lights and outlets
      // Let's approximate $0.60 per sq ft + flat $100 per room for switches/wiring
      electricalCost += (ceilingArea * 0.60) + 120;
    });

    // 5. Labor Cost
    // Flat 20% of physical assets
    const subtotal = paintCost + flooringCost + furnitureCost + electricalCost + decorationCost;
    const laborCost = subtotal * 0.20;

    return {
      paint: Math.round(paintCost),
      flooring: Math.round(flooringCost),
      furniture: Math.round(furnitureCost),
      electrical: Math.round(electricalCost),
      decoration: Math.round(decorationCost),
      labor: Math.round(laborCost),
      total: Math.round(subtotal + laborCost)
    };
  };

  const currentProjectCosts = getProjectCostReport(currentProject);

  // Generate intelligent suggestion alerts
  const getSmartSuggestions = (project, selectedRoom) => {
    const list = [];
    if (!project) return list;

    const costs = getProjectCostReport(project);
    
    // Budget alert
    if (costs.total > project.budgetLimit) {
      list.push({
        type: 'danger',
        message: `Over Budget: Estimated cost ($${costs.total.toLocaleString()}) exceeds target ($${project.budgetLimit.toLocaleString()}) by $${(costs.total - project.budgetLimit).toLocaleString()}. Try reducing luxury furniture or selecting tile flooring over marble.`
      });
    } else if (costs.total > project.budgetLimit * 0.9) {
      list.push({
        type: 'warning',
        message: 'Approaching Budget Limit: You have utilized over 90% of your budget.'
      });
    } else {
      list.push({
        type: 'success',
        message: `Healthy Budget: You are currently $${(project.budgetLimit - costs.total).toLocaleString()} under your limit.`
      });
    }

    if (selectedRoom) {
      const roomArea = selectedRoom.width * selectedRoom.length;
      
      // Calculate physical space footprint of furniture
      let totalFurnitureFootprint = 0;
      let hasBed = false;
      let hasSofa = false;
      let hasFridge = false;
      let hasDining = false;
      let plantCount = 0;

      selectedRoom.furniture.forEach(placed => {
        const item = furnitureCatalog.find(catalog => catalog.id === placed.catalogId);
        if (item) {
          // Footprint is scaled by user dimensions
          const itemArea = (item.width * placed.scaleX) * (item.length * placed.scaleY);
          totalFurnitureFootprint += itemArea;
          if (item.category === 'Bedroom' && item.id.includes('bed')) hasBed = true;
          if (item.id.includes('sofa') || item.id.includes('sectional')) hasSofa = true;
          if (item.id === 'kit_fridge') hasFridge = true;
          if (item.id.includes('dining')) hasDining = true;
          if (item.category === 'Decoration' && item.id.includes('monstera')) plantCount++;
        }
      });

      const densityPercent = Math.round((totalFurnitureFootprint / roomArea) * 100);

      // Furniture Density alerts
      if (densityPercent > 35) {
        list.push({
          type: 'danger',
          message: `Crowded Room: "${selectedRoom.name}" has high density (${densityPercent}%). Consider removing bulky items to improve room flow and walkability.`
        });
      } else if (densityPercent < 10 && roomArea > 100) {
        list.push({
          type: 'info',
          message: `Spacious Layout: "${selectedRoom.name}" has only ${densityPercent}% filled space. Excellent opportunity to add accent armchairs, rugs, or bookshelves.`
        });
      } else {
        list.push({
          type: 'success',
          message: `Perfect Spacing: "${selectedRoom.name}" furniture placement takes up ${densityPercent}% of floor space, optimal for interior layout comfort.`
        });
      }

      // Context-specific layout suggestions
      if (selectedRoom.type === 'Bedroom' && !hasBed) {
        list.push({
          type: 'warning',
          message: 'Missing Focal Point: A bedroom needs a bed. Drag a Queen or King platform bed onto the canvas.'
        });
      }
      if (selectedRoom.type === 'Living Room' && !hasSofa && roomArea > 150) {
        list.push({
          type: 'info',
          message: 'Sectional Option: Since your living room is spacious, an L-Shaped Sectional sofa would establish a premium lounge zone.'
        });
      }
      if (selectedRoom.type === 'Kitchen' && !hasFridge) {
        list.push({
          type: 'warning',
          message: 'Kitchen Workflow: No refrigerator detected. Place one near food prep areas.'
        });
      }

      // Styling synergy hints
      const currentFlooring = flooringCatalog.find(f => f.id === selectedRoom.floorType);
      if (currentFlooring?.id === 'floor_wood_oak') {
        if (selectedRoom.wallColor === '#FFFFFF' || selectedRoom.wallColor === '#F9F6F0') {
          list.push({
            type: 'success',
            message: 'Earthy Vibe Match: Oak wood flooring pairs perfectly with warm white walls, building a modern Scandinavian feel.'
          });
        } else {
          list.push({
            type: 'info',
            message: 'Styling Suggestion: Try painting your walls Alabaster or Pure White to highlight the rich oak floor tones.'
          });
        }
      }
      if (currentFlooring?.id === 'floor_marble' && selectedRoom.wallColor === '#374151') {
        list.push({
          type: 'success',
          message: 'Monochromatic Luxe: Carrara marble floors mixed with Charcoal walls builds a striking minimalist high-contrast design.'
        });
      }

      // Eco hints
      if (plantCount === 0) {
        list.push({
          type: 'info',
          message: 'Biophilic Touch: Add a Monstera plant to clean the air and inject vibrant organic color.'
        });
      }
    }

    return list;
  };

  const currentRoomSuggestions = getSmartSuggestions(currentProject, selectedRoom);

  return (
    <HouseContext.Provider
      value={{
        theme,
        toggleTheme,
        projects,
        currentProjectId,
        setCurrentProjectId,
        selectedRoomId,
        setSelectedRoomId,
        currentProject,
        selectedRoom,
        createProject,
        deleteProject,
        duplicateProject,
        renameProject,
        updateProjectNotes,
        updateProjectBudgetLimit,
        addRoom,
        updateRoom,
        deleteRoom,
        addFurniture,
        updateFurniture,
        removeFurniture,
        getProjectCostReport,
        currentProjectCosts,
        currentRoomSuggestions
      }}
    >
      {children}
    </HouseContext.Provider>
  );
};

export const useHouse = () => {
  const context = useContext(HouseContext);
  if (!context) {
    throw new Error('useHouse must be used within a HouseProvider');
  }
  return context;
};
