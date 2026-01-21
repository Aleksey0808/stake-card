import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';

const { width } = Dimensions.get('window');

const CongratsScreen = ({ navigation }) => {
  const { addPoints } = useGame();

  return (
    <ImageBackground
          style={styles.background}
          source={require('../../assets/background.png')}
        >
      <SafeAreaView style={styles.safeContainer}>
        <Text style={styles.title}>CONGRATS!</Text>
        <Image source={require('../../assets/congrats/star.png')}/>
        <Text style={styles.title}>YOU GET 100 POINTS!</Text>
        <TouchableOpacity
          style={styles.buttonOk}
            onPress={() => {
              navigation.navigate('Home');
              addPoints(100);
            }}
            >
              <Image source={require('../../assets/congrats/ok.png')}/>
          </TouchableOpacity>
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
    justifyContent: 'center',
  },
  title: {
    fontSize: 45,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 900,
  },
  buttonOk: {
    marginTop: 'auto',
    marginBottom: 80,
  },
});

export default CongratsScreen;
