// constants/dimensions.ts
export const DIMENSIONS = {
  CHARACTER: {
    SMALL: {
      head: { width: 50, height: 50 },
      body: { width: 40, height: 55 },
      totalHeight: 180,
      totalWidth: 80,
    },
    MEDIUM: {
      head: { width: 70, height: 70 },
      body: { width: 60, height: 70 },
      totalHeight: 250,
      totalWidth: 100,
    },
    LARGE: {
      head: { width: 90, height: 90 },
      body: { width: 80, height: 90 },
      totalHeight: 320,
      totalWidth: 130,
    },
  },
  
  // Component specific dimensions
  EYES: {
    SIZE: 12,
    SPACING: 5,
    PUPIL_SIZE: 8,
  },
  
  GLASSES: {
    LENS_SIZE: 20,
    BRIDGE_WIDTH: 8,
    BRIDGE_HEIGHT: 2,
  },
  
  ARMS: {
    WIDTH: 20,
    HEIGHT: 50,
  },
  
  BOOK: {
    WIDTH: 12,
    HEIGHT: 16,
  },
} as const;