// constants/styles.ts
export const TAILWIND_STYLES = {
  // Container styles
  CONTAINER: 'flex-1 items-center justify-center bg-gray-100',
  CHARACTER_CONTAINER: 'items-center relative',
  
  // Character part styles
  HEAD: 'rounded-full items-center justify-center relative z-10',
  HAIR: 'rounded-full absolute z-0',
  BODY: 'items-center relative',
  
  // Eyes and facial features
  EYES_CONTAINER: 'flex-row absolute justify-between',
  EYE: 'bg-white rounded-full items-center justify-center',
  EYEBALL: 'bg-blue-500 rounded-full',
  
  // Glasses
  GLASSES: 'flex-row items-center absolute z-20',
  GLASS_LENS: 'rounded-full border-2 border-gray-800',
  GLASS_BRIDGE: 'bg-gray-800 mx-1',
  
  // Mouth variations
  MOUTH_BASE: 'absolute rounded-full',
  MOUTH_HAPPY: 'bg-pink-400',
  MOUTH_THINKING: 'bg-pink-300',
  MOUTH_ASKING: 'bg-pink-400',
  MOUTH_CELEBRATING: 'bg-pink-600',
  
  // Clothing
  JACKET: 'bg-gray-200 rounded-lg items-center relative',
  COLLAR: 'bg-gray-200 rounded-lg absolute',
  BUTTON: 'bg-gray-800 rounded-full absolute w-1 h-1',
  SKIRT: 'bg-red-700 rounded-full',
  
  // Arms and hands
  ARM: 'bg-orange-200 rounded-lg absolute',
  HAND: 'bg-orange-200 rounded-lg absolute',
  BOOK: 'bg-red-700 rounded-sm absolute',
  
  // Legs and shoes
  LEGS: 'flex-row justify-around',
  LEG: 'bg-orange-200 rounded-lg',
  SHOES: 'flex-row justify-around',
  SHOE: 'bg-red-900 rounded-md',
  
  // Speech bubble
  SPEECH_BUBBLE: 'bg-white rounded-2xl p-4 border-2 border-blue-500 max-w-xs',
  SPEECH_TEXT: 'text-base text-center text-gray-800',
  
  // Thinking bubble
  THINKING_BUBBLE: 'absolute bg-white rounded-2xl p-3 border-2 border-gray-300',
  THINKING_TEXT: 'text-xl',
  
  // Celebration effects
  CELEBRATION_PARTICLES: 'absolute',
  PARTICLE: 'absolute text-base',
} as const;