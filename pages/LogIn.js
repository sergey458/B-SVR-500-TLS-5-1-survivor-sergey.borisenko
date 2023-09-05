import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SimpleInput } from '../components/Input';
import { LineJump } from '../components/LineJump';
import { ButtonFull } from '../components/ButtonFull';
import { Header } from '../components/Header';
import * as Font from 'expo-font';

const fetchFonts = () => {
  return Font.loadAsync({
    'FasterOne-Regular': require('../assets/fonts/FasterOne-Regular.ttf'),
  });
};

const LogIn = ({ navigation }) => {
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    fetchFonts().then(() => {
      setFontLoaded(true);
    });
  }, []);

  if (!fontLoaded) {
    return null;
  }

  return (
    <LinearGradient
      colors={['#4c669f', '#3b5998', '#192f6a']}
      style={styles.container}>
      <Header>
        <Text style={[styles.text, { fontFamily: 'FasterOne-Regular' }]}>Trombonoscope</Text>
      </Header>
      <SimpleInput placeholder="E-mail" height={50} />
      <LineJump />
      <SimpleInput placeholder="Mot de passe" height={50} />
      <LineJump />
      <LineJump />
      <LineJump />
      <ButtonFull text="Se connecter" onPress={() => navigation.navigate('HomePage')} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: '5%',
    justifyContent: 'flex-end',
    paddingBottom: '30%',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default LogIn;
