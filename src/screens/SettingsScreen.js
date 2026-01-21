import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Linking, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const SettingsScreen = ({navigation}) => {

  const handleTermsPress = () => {
      Linking.openURL('https://playline.digital/eggcard-policy');
    };

  return (
    <ImageBackground
        style={styles.background}
        source={require('../../assets/background.png')}
      >
        {/* <Header navigation={navigation} /> */}
      <SafeAreaView style={styles.safeContainer}>
          <TouchableOpacity style={styles.policyButton} onPress={handleTermsPress}>
            <Image source={require('../../assets/policy.png')} />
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
  },
  header: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  policyButton: {
    marginTop: 100,
  },
});

export default SettingsScreen;
