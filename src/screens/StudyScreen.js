import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';
import * as Progress from 'react-native-progress';

const { width } = Dimensions.get('window');
const CARD_HEIGHT = 380;

const StudyScreen = ({ navigation, route }) => {
  const { cards } = useGame();
  const { selectedCategory } = route.params;

  const dateCards = cards.filter(item => item.category === selectedCategory);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (dateCards.length === 0) {
    return (
      <ImageBackground style={styles.background} source={require('../../assets/background.png')}>
        <Header navigation={navigation} />
        <SafeAreaView style={styles.safeContainer}>
          <Text style={styles.emptyText}>No cards in this category</Text>
        </SafeAreaView>
      </ImageBackground>
    );
  }

  const currentCard = dateCards[currentIndex];

  const toggleFlip = () => {
    setShowAnswer(prev => !prev);
  };

  const goToNext = () => {
    if (currentIndex < dateCards.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowAnswer(false);
    } else {
      navigation.navigate('Congrats');
    }
  };

  console.log(currentIndex / dateCards.length)

  return (
    <ImageBackground style={styles.background} source={require('../../assets/background.png')}>
      <Header navigation={navigation} category={selectedCategory} />
      <SafeAreaView style={styles.safeContainer}>
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            {currentIndex + 1} / {dateCards.length}
          </Text>
          <Progress.Bar
            progress={currentIndex / dateCards.length}
            width={300}
            height={10}
            color="#2FD3F9"
            unfilledColor="#FFFFFF"
            borderRadius={10}
            animated={true}
          />
        </View>
        <TouchableOpacity
          style={styles.cardContainer}
          onPress={toggleFlip}
          activeOpacity={0.95}
        >
          <View style={styles.card}>
            <Image style={{position: 'absolute'}} source={showAnswer ? require('../../assets/study/board2.png') : require('../../assets/study/board.png')} />
            {/* <Text style={styles.cardTitle}>
              {showAnswer ? 'Answer' : 'Question'}
            </Text> */}

            <Text style={[styles.cardText, {color: showAnswer ? '#2F68D7' : '#fff'}]}>
              {showAnswer ? currentCard.answer : currentCard.question}
            </Text>

            {currentCard.image && !showAnswer && (
              <Image source={{ uri: currentCard.image }} style={styles.cardImage} />
            )}
          </View>
        </TouchableOpacity>

        <View style={styles.buttons}>
          <TouchableOpacity onPress={goToNext} style={styles.nextButton}>
            <Image
              source={currentIndex === dateCards.length - 1 ? require('../../assets/study/finish.png') : require('../../assets/study/next.png')}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { 
    flex: 1 
  },
  safeContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: { 
    alignItems: 'center', 
    marginBottom: 80, 
    marginRight: 20 
    },
  cardContainer: {
    // width: width * 0.85,
    // height: CARD_HEIGHT,
    marginBottom: 20,
  },
  card: {
    // backgroundColor: '#1e2f5d',
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#F33E62',
    marginBottom: 16,
  },
  cardText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 26,
    fontWeight: 700
  },
  cardImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#F33E62',
  },
  progressText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 400,
    marginBottom: 20,
  },
  buttons: {
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 80,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextIcon: {
    width: 32,
    height: 32,
  },
  emptyText: {
    color: '#aaa',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
  },
});

export default StudyScreen;