// types/character.ts
export type AnimationType = 'default' | 'happy' | 'thinking' | 'celebrating' | 'asking';

export type ExpressionType = 'neutral' | 'happy' | 'thinking' | 'asking' | 'celebrating';

export interface CharacterProps {
  animation?: AnimationType;
  text?: string;
  speaking?: boolean;
  onAnimationComplete?: () => void;
  className?: string;
  size?: 'small' | 'medium' | 'large';
}

export interface AnimationConfig {
  duration: number;
  useNativeDriver: boolean;
  loop?: boolean;
}

export interface CharacterDimensions {
  head: {
    width: number;
    height: number;
  };
  body: {
    width: number;
    height: number;
  };
  totalHeight: number;
  totalWidth: number;
}