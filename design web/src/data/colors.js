export const wallColors = [
  // Neutrals
  { name: 'Pure White', hex: '#FFFFFF', pricePerSqFt: 1.20, category: 'Neutral' },
  { name: 'Warm Alabaster', hex: '#F9F6F0', pricePerSqFt: 1.25, category: 'Neutral' },
  { name: 'Classic Greige', hex: '#D1CBC4', pricePerSqFt: 1.30, category: 'Neutral' },
  { name: 'Charcoal Slate', hex: '#374151', pricePerSqFt: 1.50, category: 'Neutral' },
  
  // Warm / Earthy
  { name: 'Earthy Terracotta', hex: '#C27D66', pricePerSqFt: 1.60, category: 'Warm' },
  { name: 'Mustard Ochre', hex: '#D97706', pricePerSqFt: 1.60, category: 'Warm' },
  { name: 'Desert Sand', hex: '#E5D3B3', pricePerSqFt: 1.35, category: 'Warm' },
  { name: 'Sage Green', hex: '#8F9779', pricePerSqFt: 1.50, category: 'Warm' },

  // Cool / Modern
  { name: 'Soft Mint', hex: '#D1EAE4', pricePerSqFt: 1.45, category: 'Cool' },
  { name: 'Ocean Breeze Blue', hex: '#93C5FD', pricePerSqFt: 1.40, category: 'Cool' },
  { name: 'Classic Navy', hex: '#1E3A8A', pricePerSqFt: 1.70, category: 'Cool' },
  { name: 'Royal Amethyst', hex: '#5B21B6', pricePerSqFt: 1.80, category: 'Cool' },
  
  // Premium
  { name: 'Obsidian Velvet', hex: '#111827', pricePerSqFt: 1.90, category: 'Premium' },
  { name: 'Emerald Forest', hex: '#064E3B', pricePerSqFt: 1.95, category: 'Premium' },
  { name: 'Teal Lagoon', hex: '#0F766E', pricePerSqFt: 1.75, category: 'Premium' }
];

export const colorThemes = [
  {
    id: 'theme_scandi',
    name: 'Scandinavian Warmth',
    description: 'Bright and airy with warm wood undertones and high natural light simulation.',
    wallColor: '#F9F6F0', // Alabaster
    ceilingColor: '#FFFFFF', // Pure White
    doorColor: '#D1CBC4', // Greige
    windowColor: '#FFFFFF',
    laborPremium: 1.0 // multiplier
  },
  {
    id: 'theme_industrial',
    name: 'Industrial Loft',
    description: 'Raw materials, dark metallic boundaries, and high-contrast walls.',
    wallColor: '#374151', // Charcoal
    ceilingColor: '#1F2937', // Dark Grey
    doorColor: '#111827', // Obsidian
    windowColor: '#1F2937',
    laborPremium: 1.2
  },
  {
    id: 'theme_boho',
    name: 'Earthy Bohemian',
    description: 'Warm, organic, and loaded with natural textures.',
    wallColor: '#E5D3B3', // Desert Sand
    ceilingColor: '#F9F6F0',
    doorColor: '#C27D66', // Terracotta
    windowColor: '#C27D66',
    laborPremium: 1.1
  },
  {
    id: 'theme_cyberpunk',
    name: 'Neon Cyberpunk',
    description: 'Futuristic high-saturation mood with deep dark bases and luminous neon trims.',
    wallColor: '#111827', // Obsidian
    ceilingColor: '#060913', // Deep Black
    doorColor: '#A855F7', // Neon Purple
    windowColor: '#06B6D4', // Neon Cyan
    laborPremium: 1.3
  },
  {
    id: 'theme_luxe',
    name: 'Emerald Luxury',
    description: 'Premium emerald jewel tones paired with white and charcoal contrasts.',
    wallColor: '#064E3B', // Emerald
    ceilingColor: '#FFFFFF',
    doorColor: '#111827',
    windowColor: '#374151',
    laborPremium: 1.25
  }
];
