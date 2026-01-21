import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Linking, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const AboutScreen = ({navigation}) => {

  return (
    <ImageBackground
        style={styles.background}
        source={require('../../assets/background.png')}
      >
        {/* <Header navigation={navigation} /> */}
      <SafeAreaView style={styles.safeContainer}>
        <Image source={require('../../assets/about/image.png')} />
          <Text style={styles.text}>
            This is an easy-to-use app that helps you learn and memorize information efficiently. {'\n\n'}
            With customizable flashcards you can study any subject at your own pace. {'\n\n'}
            Perfect for students, professionals, and lifelong learners.
          </Text>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 500,
    textAlign: 'center',
    marginTop: 40,
  },
});

export default AboutScreen;
