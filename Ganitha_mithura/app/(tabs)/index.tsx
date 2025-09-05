import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import AnimatedCharacter from '@/components/ui/AnimatedCharacter';
import { AnimationType } from '@/types/character';
import { COLORS } from '@/constants/colors';

export default function HomeScreen() {
  const [currentAnimation, setCurrentAnimation] = useState<AnimationType>('default');
  const [speaking, setSpeaking] = useState(false);
  const [currentText, setCurrentText] = useState('');

  const animations: { type: AnimationType; label: string; text: string }[] = [
    { type: 'default', label: 'Default', text: 'Hello! How can I help you?' },
    { type: 'happy', label: 'Happy', text: 'I\'m so excited to help you today! 😊' },
    { type: 'thinking', label: 'Thinking', text: 'Let me think about that for a moment...' },
    { type: 'asking', label: 'Asking', text: 'Do you have any questions for me?' },
    { type: 'celebrating', label: 'Celebrating', text: 'Fantastic! Great job! 🎉' },
  ];

  const handleAnimationChange = (animation: AnimationType, text: string) => {
    setCurrentAnimation(animation);
    setCurrentText(text);
    setSpeaking(true);
    
    // Stop speaking after 3 seconds
    setTimeout(() => setSpeaking(false), 3000);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.contentContainer}>
        {/* Character Display */}
        <View style={styles.characterContainer}>
          <AnimatedCharacter
            animation={currentAnimation}
            text={currentText}
            speaking={speaking}
            size="medium"
            onAnimationComplete={() => console.log('Animation completed')}
          />
        </View>

        {/* Control Buttons */}
        <View style={styles.controlsContainer}>
          <Text style={styles.title}>
            Choose an Animation
          </Text>
          
          {animations.map((anim) => (
            <TouchableOpacity
              key={anim.type}
              style={[
                styles.animationButton,
                currentAnimation === anim.type ? styles.activeButton : styles.inactiveButton
              ]}
              onPress={() => handleAnimationChange(anim.type, anim.text)}
            >
              <Text
                style={[
                  styles.buttonText,
                  currentAnimation === anim.type ? styles.activeButtonText : styles.inactiveButtonText
                ]}
              >
                {anim.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Toggle Speaking */}
        <TouchableOpacity
          style={styles.speakingButton}
          onPress={() => setSpeaking(!speaking)}
        >
          <Text style={styles.speakingButtonText}>
            {speaking ? 'Stop Speaking' : 'Start Speaking'}
          </Text>
        </TouchableOpacity>

        {/* Size Controls */}
        <View style={styles.sizeControls}>
          {(['small', 'medium', 'large'] as const).map((size) => (
            <TouchableOpacity
              key={size}
              style={styles.sizeButton}
              onPress={() => {
                console.log(`Size changed to: ${size}`);
              }}
            >
              <Text style={styles.sizeButtonText}>{size.charAt(0).toUpperCase() + size.slice(1)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  characterContainer: {
    marginBottom: 32,
  },
  controlsContainer: {
    width: '100%',
    maxWidth: 300,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#1f2937',
  },
  animationButton: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
  },
  activeButton: {
    backgroundColor: '#3b82f6',
    borderColor: '#2563eb',
  },
  inactiveButton: {
    backgroundColor: COLORS.WHITE,
    borderColor: '#d1d5db',
  },
  buttonText: {
    textAlign: 'center',
    fontWeight: '600',
  },
  activeButtonText: {
    color: COLORS.WHITE,
  },
  inactiveButtonText: {
    color: '#1f2937',
  },
  speakingButton: {
    marginTop: 24,
    backgroundColor: '#10b981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  speakingButtonText: {
    color: COLORS.WHITE,
    fontWeight: 'bold',
  },
  sizeControls: {
    marginTop: 24,
    flexDirection: 'row',
    gap: 16,
  },
  sizeButton: {
    backgroundColor: '#8b5cf6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  sizeButtonText: {
    color: COLORS.WHITE,
  },
});