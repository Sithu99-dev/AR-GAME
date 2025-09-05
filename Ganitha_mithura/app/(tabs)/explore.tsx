import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CharacterExpressions from '@/components/ui/CharacterExpressions';
import { AnimationType } from '@/types/character';
import { COLORS } from '@/constants/colors';

export default function ExploreScreen() {
  const expressions: AnimationType[] = ['happy', 'thinking', 'celebrating', 'asking', 'default'];
  
  const texts = [
    'I\'m feeling great today! 😊',
    'Hmm, let me consider this...',
    'Woohoo! Amazing work! 🎉',
    'What would you like to know?',
    'Ready to help you!'
  ];

  const handleExpressionChange = (expression: AnimationType) => {
    console.log('Expression changed to:', expression);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Character Expressions
        </Text>
        <Text style={styles.subtitle}>
          Watch the character cycle through different expressions automatically
        </Text>
      </View>
      
      <CharacterExpressions
        expressions={expressions}
        texts={texts}
        size="medium"
        onExpressionChange={handleExpressionChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 32,
  },
});