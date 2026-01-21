
import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Text } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useGame } from '../context/GameContext';

const Header = ({ navigation, category, show }) => {
  const { deleteCard } = useGame();

  return (
    <View style={[styles.container, {justifyContent: category || show ? 'space-between' : 'flex-start'}]}>
        <TouchableOpacity  
          style={styles.backButton}
          onPress={() => {
            navigation.goBack();
          }}>
            <Image source={require('../../assets/back.png')}/>
        </TouchableOpacity>
        {category &&
        <View style={styles.wrapper}>
          <Text style={styles.text}>{category}</Text>
        </View>
        }
        {show &&
          <TouchableOpacity  
          onPress={() => {
            deleteCard(show);
            navigation.goBack();
          }}>
          <MaterialCommunityIcons name="delete-outline" size={30} color="#fff" />
          </TouchableOpacity>
        }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    // width: '80%',
    justifyContent: 'flex-start',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginTop: 40,
    marginBottom: -60,
    zIndex: 999
  },
  backButton: {
    padding: 5,
    zIndex: 999,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 700,
    textAlign: 'center',
  },
  wrapper: {
    backgroundColor: '#F79334',
    borderRadius: 20,
    width: 140,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Header;
