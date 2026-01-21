import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { cards, points } = useGame();

  return (
    <ImageBackground
          style={styles.background}
          source={require('../../assets/background.png')}
        >
      <SafeAreaView style={styles.safeContainer}>
        <Text style={styles.title}>Hello!</Text>
        <Text style={styles.subTitle}>Stay curious. Keep learning!</Text>
        <View style={styles.board}>
          <View style={styles.wrapperBoard}>
            <View style={styles.wrapperText}>
              <Text style={styles.text}>You have</Text>
              <Text style={[styles.text, {fontSize: 40, fontWeight: 900}]}>{points}</Text>
              <Text style={styles.text}>Points</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                
              }}
              >
                <Image source={require('../../assets/home/take.png')}/>
            </TouchableOpacity>
          </View>
          <Image source={require('../../assets/home/star.png')}/>
        </View>
        <View style={styles.wrapperButtons}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Create');
            }}
            >
              <Image source={require('../../assets/home/create.png')}/>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('SelectCategory');
            }}
            >
              <Image source={require('../../assets/home/start.png')}/>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Cards');
            }}
            >
              <Image source={require('../../assets/home/card.png')}/>
          </TouchableOpacity>
        </View>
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
  },
  title: {
    fontSize: 26,
    color: '#fff',
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
  },
  board: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#1241A2',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  wrapperBoard: {
    gap: 20,
  },
  wrapperText: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
  },
  text: {
    color: '#fff',
    fontSize: 14,
  },
  wrapperButtons: {
    alignItems: 'center',
    marginTop: 20,
    gap: 20,
  },
});

export default HomeScreen;
