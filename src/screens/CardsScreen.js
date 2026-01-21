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

const CardsScreen = ({ navigation }) => {
  const { cards } = useGame();

  const renderCard = ({ item }) => {
    // console.log(item)
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate('CardDetails', { item })
        }
      >
        <View style={styles.wrapperCard}>
          <Text style={styles.textCard}>{item.question}?</Text>
          <Text style={[styles.textCard, {fontSize: 14, fontWeight: 400}]}>Answer: {item.answer}</Text>
        </View>
        <View style={styles.wrapperCategory}>
          <Text style={styles.textCategory}>{item.category}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ImageBackground
          style={styles.background}
          source={require('../../assets/background.png')}
        >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.safeContainer}>
        <FlatList
          data={cards}
          keyExtractor={item => item.id.toString()}
          renderItem={renderCard}
          contentContainerStyle={{ marginTop: 40, gap: 20, paddingBottom: 100}}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No sports added yet</Text>
          }
          showsVerticalScrollIndicator={false}
        />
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
  card: {
    backgroundColor: '#FFFFFF10',
    borderRadius: 10,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#385EF5'
  },
  wrapperCard: {
    gap: 20,
  },
  textCard: {
    textAlign: 'center',
    fontWeight: 600,
    color: '#fff',
    fontSize: 16,
  },
  wrapperCategory: {
    backgroundColor: '#F79334',
    borderRadius: 20,
    width: 70,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCategory: {
    color: '#fff',
    fontSize: 8,
    fontWeight: 500,
    textAlign: 'center',
  },
});

export default CardsScreen;
