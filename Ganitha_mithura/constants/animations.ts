// constants/animations.ts
export const ANIMATION_TIMINGS = {
  BLINK: {
    DELAY: [2000, 5000], // Random delay between 2-5 seconds
    DURATION: 150,
  },
  
  BOUNCE: {
    DURATION: 500,
    DISTANCE: -10,
  },
  
  WAVE: {
    DURATION: 400,
    ROTATION: ['-30deg', '30deg'],
  },
  
  MOUTH: {
    DURATION: 200,
    INTERVALS: 4,
  },
  
  THINKING: {
    DURATION: 1000,
    HAND_MOVEMENT: -20,
  },
  
  CELEBRATION: {
    DURATION: 300,
    SCALE: [1, 1.1],
  },
  
  HEAD_ROTATION: {
    DURATION: 800,
    ANGLES: ['-15deg', '15deg'],
  },
} as const;