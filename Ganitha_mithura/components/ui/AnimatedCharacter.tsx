import React, { useRef, useEffect, useState } from 'react';
import { 
  View, 
  Animated, 
  Dimensions, 
  Text,
  ViewStyle,
  StyleSheet,
} from 'react-native';

// Import types and constants
import { 
  CharacterProps, 
  AnimationType, 
  ExpressionType,
  AnimationConfig 
} from '../../types/character';
import { 
  COLORS, 
  DIMENSIONS, 
  ANIMATION_TIMINGS,
} from '../../constants';

const { width } = Dimensions.get('window');

const AnimatedCharacter: React.FC<CharacterProps> = ({ 
  animation = 'default', 
  text = '',
  speaking = false,
  onAnimationComplete,
  className = '',
  size = 'medium'
}) => {
  // Animation values
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const eyeBlinkAnim = useRef(new Animated.Value(1)).current;
  const mouthAnim = useRef(new Animated.Value(0)).current;
  const armWaveAnim = useRef(new Animated.Value(0)).current;
  const thinkingAnim = useRef(new Animated.Value(0)).current;
  const celebrateAnim = useRef(new Animated.Value(0)).current;

  const [currentExpression, setCurrentExpression] = useState<ExpressionType>('neutral');
  
  // Get dimensions based on size
  const charDimensions = DIMENSIONS.CHARACTER[size.toUpperCase() as keyof typeof DIMENSIONS.CHARACTER];

  useEffect(() => {
    startAnimation(animation);
  }, [animation]);

  useEffect(() => {
    if (speaking) {
      startMouthAnimation();
    } else {
      stopMouthAnimation();
    }
  }, [speaking]);

  // Auto-blinking animation
  useEffect(() => {
    const blinkLoop = () => {
      Animated.sequence([
        Animated.delay(
          Math.random() * (ANIMATION_TIMINGS.BLINK.DELAY[1] - ANIMATION_TIMINGS.BLINK.DELAY[0]) + 
          ANIMATION_TIMINGS.BLINK.DELAY[0]
        ),
        Animated.timing(eyeBlinkAnim, {
          toValue: 0,
          duration: ANIMATION_TIMINGS.BLINK.DURATION,
          useNativeDriver: true,
        }),
        Animated.timing(eyeBlinkAnim, {
          toValue: 1,
          duration: ANIMATION_TIMINGS.BLINK.DURATION,
          useNativeDriver: true,
        }),
      ]).start(() => blinkLoop());
    };
    blinkLoop();
  }, []);

  const createAnimationConfig = (duration: number, useNativeDriver: boolean = true): AnimationConfig => ({
    duration,
    useNativeDriver,
  });

  const resetAnimations = () => {
    Animated.parallel([
      Animated.timing(bounceAnim, { 
        ...createAnimationConfig(300), 
        toValue: 0 
      }),
      Animated.timing(armWaveAnim, { 
        ...createAnimationConfig(300), 
        toValue: 0 
      }),
      Animated.timing(thinkingAnim, { 
        ...createAnimationConfig(300), 
        toValue: 0 
      }),
      Animated.timing(celebrateAnim, { 
        ...createAnimationConfig(300), 
        toValue: 0 
      }),
    ]).start();
  };

  const startAnimation = (animationType: AnimationType) => {
    resetAnimations();

    switch (animationType) {
      case 'happy':
        setCurrentExpression('happy');
        Animated.loop(
          Animated.sequence([
            Animated.timing(bounceAnim, {
              ...createAnimationConfig(ANIMATION_TIMINGS.BOUNCE.DURATION),
              toValue: ANIMATION_TIMINGS.BOUNCE.DISTANCE,
            }),
            Animated.timing(bounceAnim, {
              ...createAnimationConfig(ANIMATION_TIMINGS.BOUNCE.DURATION),
              toValue: 0,
            }),
          ])
        ).start();
        break;

      case 'thinking':
        setCurrentExpression('thinking');
        Animated.loop(
          Animated.sequence([
            Animated.timing(thinkingAnim, {
              ...createAnimationConfig(ANIMATION_TIMINGS.THINKING.DURATION),
              toValue: 1,
            }),
            Animated.timing(thinkingAnim, {
              ...createAnimationConfig(ANIMATION_TIMINGS.THINKING.DURATION),
              toValue: 0,
            }),
          ])
        ).start();
        break;

      case 'celebrating':
        setCurrentExpression('celebrating');
        Animated.parallel([
          Animated.loop(
            Animated.sequence([
              Animated.timing(celebrateAnim, {
                ...createAnimationConfig(ANIMATION_TIMINGS.CELEBRATION.DURATION),
                toValue: 1,
              }),
              Animated.timing(celebrateAnim, {
                ...createAnimationConfig(ANIMATION_TIMINGS.CELEBRATION.DURATION),
                toValue: 0,
              }),
            ])
          ),
          Animated.loop(
            Animated.sequence([
              Animated.timing(armWaveAnim, {
                ...createAnimationConfig(ANIMATION_TIMINGS.WAVE.DURATION),
                toValue: 1,
              }),
              Animated.timing(armWaveAnim, {
                ...createAnimationConfig(ANIMATION_TIMINGS.WAVE.DURATION),
                toValue: -1,
              }),
            ])
          ),
        ]).start();
        break;

      case 'asking':
        setCurrentExpression('asking');
        Animated.loop(
          Animated.sequence([
            Animated.timing(rotateAnim, {
              ...createAnimationConfig(ANIMATION_TIMINGS.HEAD_ROTATION.DURATION),
              toValue: 1,
            }),
            Animated.timing(rotateAnim, {
              ...createAnimationConfig(ANIMATION_TIMINGS.HEAD_ROTATION.DURATION),
              toValue: -1,
            }),
            Animated.timing(rotateAnim, {
              ...createAnimationConfig(ANIMATION_TIMINGS.HEAD_ROTATION.DURATION),
              toValue: 0,
            }),
          ])
        ).start();
        break;

      case 'default':
      default:
        setCurrentExpression('neutral');
        Animated.timing(scaleAnim, {
          ...createAnimationConfig(300),
          toValue: 1,
        }).start();
        break;
    }
  };

  const startMouthAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(mouthAnim, {
          ...createAnimationConfig(ANIMATION_TIMINGS.MOUTH.DURATION),
          toValue: 1,
        }),
        Animated.timing(mouthAnim, {
          ...createAnimationConfig(ANIMATION_TIMINGS.MOUTH.DURATION),
          toValue: 0.3,
        }),
        Animated.timing(mouthAnim, {
          ...createAnimationConfig(ANIMATION_TIMINGS.MOUTH.DURATION),
          toValue: 0.8,
        }),
        Animated.timing(mouthAnim, {
          ...createAnimationConfig(ANIMATION_TIMINGS.MOUTH.DURATION),
          toValue: 0,
        }),
      ])
    ).start();
  };

  const stopMouthAnimation = () => {
    mouthAnim.stopAnimation();
    Animated.timing(mouthAnim, {
      ...createAnimationConfig(ANIMATION_TIMINGS.MOUTH.DURATION),
      toValue: 0,
    }).start();
  };

  // Interpolated values
  const headRotate = rotateAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ANIMATION_TIMINGS.HEAD_ROTATION.ANGLES,
  });

  const armRotation = armWaveAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ANIMATION_TIMINGS.WAVE.ROTATION,
  });

  const eyeScale = eyeBlinkAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.1, 1],
  });

  const mouthScale = mouthAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.3],
  });

  const thinkingHandY = thinkingAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, ANIMATION_TIMINGS.THINKING.HAND_MOVEMENT],
  });

  const celebrationScale = celebrateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ANIMATION_TIMINGS.CELEBRATION.SCALE,
  });

  // Dynamic styles based on size and expression
  const getCharacterStyles = (): ViewStyle => ({
    width: charDimensions.totalWidth,
    height: charDimensions.totalHeight,
  });

  const getHeadStyles = (): ViewStyle => ({
    width: charDimensions.head.width,
    height: charDimensions.head.height,
    backgroundColor: COLORS.SKIN,
    borderRadius: charDimensions.head.width / 2,
  });

  const getBodyStyles = (): ViewStyle => ({
    width: charDimensions.body.width,
    height: charDimensions.body.height,
    backgroundColor: COLORS.JACKET,
    borderRadius: 10,
  });

  const getMouthColor = () => {
    switch (currentExpression) {
      case 'happy':
        return COLORS.MOUTH_HAPPY;
      case 'celebrating':
        return COLORS.MOUTH_HAPPY;
      default:
        return COLORS.MOUTH;
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.characterContainer,
          getCharacterStyles(),
          {
            transform: [
              { translateY: bounceAnim },
              { rotate: headRotate },
              { scale: Animated.multiply(scaleAnim, celebrationScale) },
            ],
          },
        ]}
      >
        {/* Hair */}
        <View
          style={[
            styles.hair,
            {
              width: charDimensions.head.width + 10,
              height: charDimensions.head.height / 2,
              backgroundColor: COLORS.HAIR,
              top: -20,
            }
          ]}
        />
        
        {/* Head */}
        <View
          style={[
            styles.head,
            getHeadStyles(),
          ]}
        >
          {/* Eyes */}
          <View
            style={[
              styles.eyesContainer,
              {
                top: charDimensions.head.height * 0.3,
                width: charDimensions.head.width * 0.7,
              }
            ]}
          >
            <Animated.View
              style={[
                styles.eye,
                {
                  width: DIMENSIONS.EYES.SIZE,
                  height: DIMENSIONS.EYES.SIZE,
                  transform: [{ scaleY: eyeScale }],
                },
              ]}
            >
              <View
                style={[
                  styles.eyeball,
                  {
                    width: DIMENSIONS.EYES.PUPIL_SIZE,
                    height: DIMENSIONS.EYES.PUPIL_SIZE,
                  }
                ]}
              />
            </Animated.View>
            
            <Animated.View
              style={[
                styles.eye,
                {
                  width: DIMENSIONS.EYES.SIZE,
                  height: DIMENSIONS.EYES.SIZE,
                  transform: [{ scaleY: eyeScale }],
                },
              ]}
            >
              <View
                style={[
                  styles.eyeball,
                  {
                    width: DIMENSIONS.EYES.PUPIL_SIZE,
                    height: DIMENSIONS.EYES.PUPIL_SIZE,
                  }
                ]}
              />
            </Animated.View>
          </View>

          {/* Glasses */}
          <View
            style={[
              styles.glasses,
              { top: charDimensions.head.height * 0.25 }
            ]}
          >
            <View
              style={[
                styles.glassLens,
                {
                  width: DIMENSIONS.GLASSES.LENS_SIZE,
                  height: DIMENSIONS.GLASSES.LENS_SIZE,
                }
              ]}
            />
            <View
              style={[
                styles.glassBridge,
                {
                  width: DIMENSIONS.GLASSES.BRIDGE_WIDTH,
                  height: DIMENSIONS.GLASSES.BRIDGE_HEIGHT,
                }
              ]}
            />
            <View
              style={[
                styles.glassLens,
                {
                  width: DIMENSIONS.GLASSES.LENS_SIZE,
                  height: DIMENSIONS.GLASSES.LENS_SIZE,
                }
              ]}
            />
          </View>

          {/* Nose */}
          <View
            style={[
              styles.nose,
              {
                top: charDimensions.head.height * 0.5,
                backgroundColor: COLORS.SKIN,
              }
            ]}
          />

          {/* Mouth */}
          <Animated.View
            style={[
              styles.mouth,
              {
                width: currentExpression === 'thinking' ? 10 : 
                       currentExpression === 'asking' ? 12 :
                       currentExpression === 'celebrating' ? 20 : 15,
                height: currentExpression === 'asking' ? 12 : 8,
                top: charDimensions.head.height * 0.65,
                backgroundColor: getMouthColor(),
                transform: [{ scaleX: mouthScale }],
              }
            ]}
          />
        </View>

        {/* Body */}
        <View style={[styles.body, { marginTop: 5 }]}>
          {/* Jacket */}
          <View
            style={[
              styles.jacket,
              getBodyStyles(),
            ]}
          >
            {/* Collar */}
            <View
              style={[
                styles.collar,
                {
                  width: charDimensions.body.width + 5,
                  height: 20,
                  top: -5,
                  backgroundColor: COLORS.JACKET,
                }
              ]}
            />
            
            {/* Buttons */}
            {[20, 35, 50].map((top, index) => (
              <View
                key={index}
                style={[styles.button, { top }]}
              />
            ))}
          </View>

          {/* Left Arm */}
          <Animated.View
            style={[
              styles.arm,
              styles.leftArm,
              {
                width: DIMENSIONS.ARMS.WIDTH,
                height: DIMENSIONS.ARMS.HEIGHT,
                backgroundColor: COLORS.SKIN,
                transform: [
                  { rotate: armRotation },
                  { translateY: thinkingHandY },
                ],
              },
            ]}
          >
            <View
              style={[
                styles.hand,
                {
                  backgroundColor: COLORS.SKIN,
                }
              ]}
            />
          </Animated.View>
          
          {/* Right Arm */}
          <Animated.View
            style={[
              styles.arm,
              styles.rightArm,
              {
                width: DIMENSIONS.ARMS.WIDTH,
                height: DIMENSIONS.ARMS.HEIGHT,
                backgroundColor: COLORS.SKIN,
                transform: animation === 'thinking' ? [{ translateY: thinkingHandY }] : [],
              },
            ]}
          >
            <View
              style={[
                styles.hand,
                {
                  backgroundColor: COLORS.SKIN,
                }
              ]}
            >
              {/* Book */}
              <View
                style={[
                  styles.book,
                  {
                    width: DIMENSIONS.BOOK.WIDTH,
                    height: DIMENSIONS.BOOK.HEIGHT,
                    backgroundColor: COLORS.BOOK,
                  }
                ]}
              />
            </View>
          </Animated.View>
        </View>

        {/* Skirt */}
        <View
          style={[
            styles.skirt,
            {
              width: charDimensions.body.width + 20,
              height: 50,
              backgroundColor: COLORS.SKIRT,
              marginTop: 10,
            }
          ]}
        />

        {/* Legs */}
        <View style={[styles.legs, { width: 40, marginTop: 10 }]}>
          <View
            style={[
              styles.leg,
              {
                backgroundColor: COLORS.SKIN,
              }
            ]}
          />
          <View
            style={[
              styles.leg,
              {
                backgroundColor: COLORS.SKIN,
              }
            ]}
          />
        </View>

        {/* Shoes */}
        <View style={[styles.shoes, { width: 50, marginTop: 5 }]}>
          <View
            style={[
              styles.shoe,
              {
                backgroundColor: COLORS.SHOES,
              }
            ]}
          />
          <View
            style={[
              styles.shoe,
              {
                backgroundColor: COLORS.SHOES,
              }
            ]}
          />
        </View>

        {/* Thinking bubble (only visible during thinking animation) */}
        {animation === 'thinking' && (
          <Animated.View
            style={[
              styles.thinkingBubble,
              {
                opacity: thinkingAnim,
                transform: [{ scale: thinkingAnim }],
              },
            ]}
          >
            <Text style={styles.thinkingText}>🤔</Text>
          </Animated.View>
        )}

        {/* Celebration particles */}
        {animation === 'celebrating' && (
          <Animated.View
            style={[
              styles.celebrationParticles,
              {
                opacity: celebrateAnim,
              },
            ]}
          >
            <Text style={[styles.particle, { left: 0, top: 0 }]}>
              ✨
            </Text>
            <Text style={[styles.particle, { left: 20, top: 10 }]}>
              🎉
            </Text>
            <Text style={[styles.particle, { right: 20, top: 20 }]}>
              ✨
            </Text>
            <Text style={[styles.particle, { left: 30, bottom: 10 }]}>
              🎊
            </Text>
          </Animated.View>
        )}
      </Animated.View>

      {/* Speech text */}
      {text && (
        <View
          style={[
            styles.speechBubble,
            {
              marginTop: 20,
              maxWidth: width * 0.8,
            }
          ]}
        >
          <Text style={styles.speechText}>{text}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.BACKGROUND,
  },
  characterContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  
  // Hair
  hair: {
    borderRadius: 40,
    position: 'absolute',
    zIndex: 0,
  },
  
  // Head
  head: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 1,
  },
  
  // Eyes
  eyesContainer: {
    flexDirection: 'row',
    position: 'absolute',
    justifyContent: 'space-between',
  },
  eye: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyeball: {
    backgroundColor: COLORS.EYES,
    borderRadius: 4,
  },
  
  // Glasses
  glasses: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    zIndex: 2,
  },
  glassLens: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.GRAY,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  glassBridge: {
    backgroundColor: COLORS.GRAY,
    marginHorizontal: 2,
  },
  
  // Nose
  nose: {
    width: 3,
    height: 3,
    borderRadius: 2,
    position: 'absolute',
  },
  
  // Mouth
  mouth: {
    borderRadius: 8,
    position: 'absolute',
  },
  
  // Body
  body: {
    alignItems: 'center',
    position: 'relative',
  },
  jacket: {
    borderRadius: 10,
    alignItems: 'center',
    position: 'relative',
  },
  collar: {
    borderRadius: 10,
    position: 'absolute',
  },
  button: {
    width: 4,
    height: 4,
    backgroundColor: COLORS.GRAY,
    borderRadius: 2,
    position: 'absolute',
  },
  
  // Arms
  arm: {
    borderRadius: 10,
    position: 'absolute',
    top: 10,
  },
  leftArm: {
    left: -25,
  },
  rightArm: {
    right: -25,
  },
  hand: {
    width: 15,
    height: 15,
    borderRadius: 8,
    position: 'absolute',
    bottom: -5,
    left: 2.5,
  },
  book: {
    borderRadius: 2,
    position: 'absolute',
    top: -10,
    left: 1.5,
  },
  
  // Skirt
  skirt: {
    borderRadius: 40,
  },
  
  // Legs
  legs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  leg: {
    width: 15,
    height: 30,
    borderRadius: 8,
  },
  
  // Shoes
  shoes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  shoe: {
    width: 20,
    height: 12,
    borderRadius: 6,
  },
  
  // Thinking bubble
  thinkingBubble: {
    position: 'absolute',
    top: -60,
    right: -30,
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
    padding: 10,
    borderWidth: 2,
    borderColor: COLORS.LIGHT_GRAY,
  },
  thinkingText: {
    fontSize: 20,
  },
  
  // Celebration particles
  celebrationParticles: {
    position: 'absolute',
    top: -40,
    width: 100,
    height: 100,
  },
  particle: {
    position: 'absolute',
    fontSize: 16,
  },
  
  // Speech bubble
  speechBubble: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 15,
    padding: 15,
    borderWidth: 2,
    borderColor: COLORS.BUBBLE_BORDER,
  },
  speechText: {
    fontSize: 16,
    textAlign: 'center',
    color: COLORS.GRAY,
  },
});

export default AnimatedCharacter;