// utils/animationHelpers.ts
import { Animated } from 'react-native';
import { ANIMATION_TIMINGS } from '../constants';

export class AnimationHelper {
  static createSequence(animations: Animated.CompositeAnimation[]): Animated.CompositeAnimation {
    return Animated.sequence(animations);
  }

  static createParallel(animations: Animated.CompositeAnimation[]): Animated.CompositeAnimation {
    return Animated.parallel(animations);
  }

  static createLoop(animation: Animated.CompositeAnimation, iterations?: number): Animated.CompositeAnimation {
    return Animated.loop(animation, { iterations });
  }

  static createTiming(
    animatedValue: Animated.Value,
    config: {
      toValue: number;
      duration?: number;
      useNativeDriver?: boolean;
    }
  ): Animated.CompositeAnimation {
    return Animated.timing(animatedValue, {
      duration: config.duration || 300,
      useNativeDriver: config.useNativeDriver !== false,
      ...config,
    });
  }

  static createSpring(
    animatedValue: Animated.Value,
    config: {
      toValue: number;
      tension?: number;
      friction?: number;
      useNativeDriver?: boolean;
    }
  ): Animated.CompositeAnimation {
    return Animated.spring(animatedValue, {
      tension: config.tension || 100,
      friction: config.friction || 8,
      useNativeDriver: config.useNativeDriver !== false,
      ...config,
    });
  }

  static getRandomDelay(min: number = 1000, max: number = 3000): number {
    return Math.random() * (max - min) + min;
  }
}