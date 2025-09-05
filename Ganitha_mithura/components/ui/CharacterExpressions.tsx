import React from 'react';
import { View, StyleSheet } from 'react-native';
import AnimatedCharacter from './AnimatedCharacter';
import { AnimationType } from '../../types/character';

interface CharacterExpressionsProps {
  expressions: AnimationType[];
  texts?: string[];
  size?: 'small' | 'medium' | 'large';
  onExpressionChange?: (expression: AnimationType) => void;
}

const CharacterExpressions: React.FC<CharacterExpressionsProps> = ({
  expressions,
  texts = [],
  size = 'medium',
  onExpressionChange,
}) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % expressions.length;
        onExpressionChange?.(expressions[next]);
        return next;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [expressions, onExpressionChange]);

  return (
    <View style={styles.container}>
      <AnimatedCharacter
        animation={expressions[currentIndex]}
        text={texts[currentIndex] || ''}
        size={size}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CharacterExpressions;