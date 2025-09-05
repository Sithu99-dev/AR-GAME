import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AnimatedCharacter from './components/AnimatedCharacter';

export default function App() {
  const [currentAnimation, setCurrentAnimation] = useState('default');
  const [speaking, setSpeaking] = useState(false);
  const [currentText, setCurrentText] = useState('');

  const animations = [
    { type: 'default', label: 'Default', text: 'Hello! How can I help you?' },
    { type: 'happy', label: 'Happy', text: 'I\'m so excited to help you today! 😊' },
    { type: 'thinking', label: 'Thinking', text: 'Let me think about that for a moment...' },
    { type: 'asking', label: 'Asking', text: 'Do you have any questions for me?' },
    { type: 'celebrating', label: 'Celebrating', text: 'Fantastic! Great job! 🎉' },
  ];

  const handleAnimationChange = (animation, text) => {
    setCurrentAnimation(animation);
    setCurrentText(text);
    setSpeaking(true);
    
    // Stop speaking after 3 seconds
    setTimeout(() => setSpeaking(false), 3000);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.appTitle}>Animated Character App</Text>
        
        {/* Character Display */}
        <View style={styles.characterContainer}>
          <AnimatedCharacter
            animation={currentAnimation}
            text={currentText}
            speaking={speaking}
            size="medium"
          />
        </View>

        {/* Control Buttons */}
        <View style={styles.controlsContainer}>
          <Text style={styles.title}>Choose an Animation</Text>
          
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

        <StatusBar style="auto" />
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
    padding: 20,
    paddingTop: 60,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  characterContainer: {
    marginBottom: 40,
  },
  controlsContainer: {
    width: '100%',
    maxWidth: 300,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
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
    backgroundColor: '#ffffff',
    borderColor: '#d1d5db',
  },
  buttonText: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
  activeButtonText: {
    color: '#ffffff',
  },
  inactiveButtonText: {
    color: '#1f2937',
  },
  speakingButton: {
    marginTop: 30,
    backgroundColor: '#10b981',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  speakingButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});