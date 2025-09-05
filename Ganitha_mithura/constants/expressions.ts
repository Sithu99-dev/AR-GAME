// constants/expressions.ts
export const EXPRESSION_CONFIG = {
  neutral: {
    mouthStyle: 'w-4 h-2',
    eyeStyle: 'normal',
  },
  happy: {
    mouthStyle: 'w-5 h-2 scale-y-50',
    eyeStyle: 'squinted',
  },
  thinking: {
    mouthStyle: 'w-3 h-2',
    eyeStyle: 'focused',
  },
  asking: {
    mouthStyle: 'w-3 h-3 rounded-full',
    eyeStyle: 'wide',
  },
  celebrating: {
    mouthStyle: 'w-5 h-2',
    eyeStyle: 'bright',
  },
} as const;