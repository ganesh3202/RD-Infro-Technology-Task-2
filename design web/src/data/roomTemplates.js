export const roomTemplates = [
  {
    type: 'Bedroom',
    name: 'Cozy Bedroom Master',
    width: 14,
    length: 12,
    height: 9,
    wallColor: '#F9F6F0', // Alabaster
    ceilingColor: '#FFFFFF',
    doorColor: '#D1CBC4',
    windowColor: '#FFFFFF',
    floorType: 'floor_wood_oak',
    furniture: [
      {
        id: 'start_bed',
        catalogId: 'br_bed_queen',
        x: 7.0, // center x (room width is 14)
        y: 3.5, // center y (room depth is 12)
        rotation: 180,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_nightstand_l',
        catalogId: 'br_nightstand',
        x: 3.0,
        y: 1.5,
        rotation: 180,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_nightstand_r',
        catalogId: 'br_nightstand',
        x: 11.0,
        y: 1.5,
        rotation: 180,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_wardrobe',
        catalogId: 'br_wardrobe',
        x: 3.0,
        y: 9.5,
        rotation: 90,
        scaleX: 1,
        scaleY: 1
      }
    ]
  },
  {
    type: 'Living Room',
    name: 'Elegant Living Hall',
    width: 18,
    length: 16,
    height: 10,
    wallColor: '#D1CBC4', // Greige
    ceilingColor: '#FFFFFF',
    doorColor: '#111827',
    windowColor: '#FFFFFF',
    floorType: 'floor_marble',
    furniture: [
      {
        id: 'start_sectional',
        catalogId: 'lr_sofa_sectional',
        x: 9.0,
        y: 12.0,
        rotation: 0,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_coffee_table',
        catalogId: 'lr_coffee_table',
        x: 9.0,
        y: 8.0,
        rotation: 0,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_tv_stand',
        catalogId: 'lr_tv_stand',
        x: 9.0,
        y: 2.0,
        rotation: 180,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_tv',
        catalogId: 'lr_tv',
        x: 9.0,
        y: 1.2,
        rotation: 180,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_rug',
        catalogId: 'lr_rug',
        x: 9.0,
        y: 9.5,
        rotation: 0,
        scaleX: 1,
        scaleY: 1
      }
    ]
  },
  {
    type: 'Kitchen',
    name: 'Chef Specialty Kitchen',
    width: 12,
    length: 10,
    height: 9,
    wallColor: '#FFFFFF',
    ceilingColor: '#FFFFFF',
    doorColor: '#D1CBC4',
    windowColor: '#FFFFFF',
    floorType: 'floor_tiles',
    furniture: [
      {
        id: 'start_island',
        catalogId: 'kit_island',
        x: 6.0,
        y: 6.0,
        rotation: 0,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_fridge',
        catalogId: 'kit_fridge',
        x: 2.0,
        y: 2.0,
        rotation: 0,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_cabinets',
        catalogId: 'kit_cabinets',
        x: 6.0,
        y: 1.5,
        rotation: 0,
        scaleX: 1,
        scaleY: 1
      }
    ]
  },
  {
    type: 'Bathroom',
    name: 'Luxury Restroom Spa',
    width: 10,
    length: 8,
    height: 8.5,
    wallColor: '#D1EAE4', // Soft Mint
    ceilingColor: '#FFFFFF',
    doorColor: '#FFFFFF',
    windowColor: '#FFFFFF',
    floorType: 'floor_marble',
    furniture: [
      {
        id: 'start_vanity',
        catalogId: 'bath_vanity',
        x: 5.0,
        y: 1.5,
        rotation: 0,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_tub',
        catalogId: 'bath_tub',
        x: 8.0,
        y: 5.0,
        rotation: 90,
        scaleX: 1,
        scaleY: 1
      },
      {
        id: 'start_toilet',
        catalogId: 'bath_toilet',
        x: 2.0,
        y: 5.0,
        rotation: 270,
        scaleX: 1,
        scaleY: 1
      }
    ]
  }
];
