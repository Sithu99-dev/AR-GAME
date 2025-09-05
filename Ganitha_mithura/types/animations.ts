// types/animations.ts
export interface AnimationTimings {
  blink: {
    delay: number[];
    duration: number;
  };
  bounce: {
    duration: number;
    distance: number;
  };
  wave: {
    duration: number;
    rotation: string[];
  };
  mouth: {
    duration: number;
    intervals: number;
  };
  thinking: {
    duration: number;
    handMovement: number;
  };
  celebration: {
    duration: number;
    scale: number[];
  };
}