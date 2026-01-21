import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import Header from '../components/Header';
import * as ImagePicker from 'expo-image-picker';

const { width } = Dimensions.get('window');

const CreateScreen = ({ navigation }) => {
  const { points } = useGame();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permission required', 'Allow access to photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <ImageBackground
          style={styles.background}
          source={require('../../assets/background.png')}
        >
          <Header navigation={navigation} />
      <SafeAreaView style={styles.safeContainer}>
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <Text style={[styles.label, {marginBottom: 10,}]}>Question</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter question"
              placeholderTextColor="#757089"
              value={question}
              onChangeText={setQuestion}
            />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={[styles.label, {marginBottom: 10,}]}>Answer</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Answer"
              placeholderTextColor="#757089"
              value={answer}
              onChangeText={setAnswer}
            />
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              onPress={() => {
                pickImage();
              }}
              >
                <Image source={require('../../assets/create/image.png')}/>
            </TouchableOpacity>
            <Text style={[styles.label, {fontSize: 18}]}>Image</Text>
          </View>
          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Category', { question, answer, image });
              }}
              >
                <Image source={require('../../assets/create/add.png')}/>
            </TouchableOpacity>
            <Text style={[styles.label, {fontSize: 18}]}>Category</Text>
          </View>
        </View>
        <View style={styles.buttons}>
          {/* <TouchableOpacity
            onPress={() => {
              navigation.navigate('Create');
            }}
            >
              <Image source={require('../../assets/create/save.png')}/>
          </TouchableOpacity> */}
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Create');
            }}
            >
              <Image source={require('../../assets/create/cancel.png')}/>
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
  inputContainer: {
    width: '100%',
    marginTop: 20,
    marginBottom: 18,
    gap: 20,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    // backgroundColor: '#1e2f5d',
    borderRadius: 10,
    color: '#fff',
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#F33E62',
  },
  buttonContainer: {
    gap: 20,
    marginTop: 20,
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  buttons: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
    marginTop: 'auto',
    marginBottom: 60,
  }
});

export default CreateScreen;
