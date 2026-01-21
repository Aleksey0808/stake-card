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
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - 60) / 2;

const SelectCategoryScreen = ({ navigation }) => {
  const { categories, addCategory, addCard } = useGame();
  const [selectedCategory, setSelectedCategory] = useState(null);
  // console.log('route', route.params)


  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
  };

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        selectedCategory === item && styles.categoryButtonActive,
      ]}
      onPress={() => handleSelectCategory(item)}
    >
      <Text
        style={
          [styles.categoryText,
          selectedCategory === item && styles.categoryTextActive,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground
      style={styles.background}
      source={require('../../assets/background.png')}
    >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.safeContainer}>
        <Text style={styles.title}>Choose Category</Text>

        {categories.length > 0 ? (
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <Text style={styles.emptyText}>No categories yet</Text>
        )}

        <View style={styles.buttons}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Study', {selectedCategory});
            }}
            disabled={!selectedCategory}
          >
            <Image source={require('../../assets/create/start.png')} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1 },
  safeContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 30,
    color: '#fff',
    textTransform: 'uppercase',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  addIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
  },
  list: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  categoryButton: {
    width: 180,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a4f8c',
    marginVertical: 10,
  },
  categoryButtonActive: {
    backgroundColor: '#F79334',
    borderColor: '#F33E62',
  },
  categoryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 700,
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  emptyText: {
    color: '#777',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
  buttons: {
    width: '100%',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 60,
  },
  nextBtn: {
    padding: 16,
    backgroundColor: '#F33E62',
    borderRadius: 16,
  },
  nextBtnDisabled: {
    backgroundColor: '#555',
  },
  nextIcon: {
    width: 36,
    height: 36,
  },
});

export default SelectCategoryScreen;