import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [cards, setCards] = useState([]);
  const [categories, setCategories] = useState([]);
  const [points, setPoints] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedCards = await AsyncStorage.getItem('cards');
        const savedCategories = await AsyncStorage.getItem('categories');
        const savedPoints = await AsyncStorage.getItem('points');
        
        if (savedCards) setCards(JSON.parse(savedCards));
        if (savedCategories) setCategories(JSON.parse(savedCategories));
        if (savedPoints) setPoints(parseInt(savedPoints, 10));
      } catch (e) {
        console.log('Error loading data:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveDate = async () => {
      try {
        await AsyncStorage.setItem('cards', JSON.stringify(cards));
        await AsyncStorage.setItem('categories', JSON.stringify(categories));
        await AsyncStorage.setItem('points', points.toString());
      } catch (e) {
        console.log('Error saving date:', e);
      }
    };
    saveDate();
  }, [cards, points, categories]);

  const addCard = (card) => {
    const newCard = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      question: '',
      answer: '',
      image: null,
      category: '',
      ...card,
    };
    setCards(prev => [...prev, newCard]);
  };

  const updateCard = (id, updatedFields) => {
    setCards(prev =>
      prev.map(item =>
        item.id === id ? { ...item, ...updatedFields } : item
      )
    );
  };

  const deleteCard = (id) => {
    setCards(prev => prev.filter(item => item.id !== id));
  };

  const addPoints = (amount) => {
    setPoints(prev => prev + amount);
  };

  const resetPoints = () => {
    setPoints(0);
  };

  const addCategory = (name) => {
    const normalized = name.trim();
    if (!normalized) return;
    if (categories.includes(normalized)) return;

    setCategories(prev => [...prev, normalized]);
  };

  const deleteCategory = (name) => {
    setCategories(prev => prev.filter(cat => cat !== name));
    setCards(prev =>
      prev.map(card => (card.category === name ? { ...card, category: '' } : card))
    );
  };

  const getAllCategories = () => categories;

  return (
    <GameContext.Provider
      value={{
        cards,
        points,
        addCard,
        updateCard,
        deleteCard,
        addPoints,
        resetPoints,
        addCategory,
        deleteCategory,
        getAllCategories,
        categories
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);