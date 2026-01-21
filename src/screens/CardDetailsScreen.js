import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  TextInput,
  FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const CardDetailsScreen = ({ navigation, route }) => {
  const { item } = route.params;
  // console.log('item', item)

  return (
    <ImageBackground
          style={styles.background}
          source={require('../../assets/background.png')}
        >
      <Header navigation={navigation} show={item.id} />
      <SafeAreaView style={styles.safeContainer}>
        <View style={styles.header}>
          <View style={styles.wrapperCategory}>
            <Text style={styles.text}>{item.category}</Text>
          </View>
        </View>
        <View style={styles.wrapper}>
          <Image source={require('../../assets/details/questionBoard.png')} />
          <Text style={[styles.text, {position: 'absolute', fontSize: 18}]}>{item.question}</Text>
        </View>
        <View style={styles.wrapper}>
          <Image source={require('../../assets/details/answerBoard.png')} />
          <Text style={[styles.text, {position: 'absolute', fontSize: 18}]}>{item.answer}</Text>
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
    alignItems: 'center',
  },
  header: {
    marginTop: 20,
    width: '80%',
    alignItems: 'flex-end'
  },
  wrapperCategory: {
    backgroundColor: '#F79334',
    borderRadius: 20,
    width: 140,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 700,
    textAlign: 'center',
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  }
});

export default CardDetailsScreen;
