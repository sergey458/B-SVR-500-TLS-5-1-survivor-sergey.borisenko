import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SimpleInput } from '../components/Input';
import { LineJump } from '../components/LineJump';
import { ButtonFull } from '../components/ButtonFull';
import { Header } from '../components/Header';
import * as Font from 'expo-font';

// oliver.lewis@masurao.jp
// password

const fetchFonts = () => {
  return Font.loadAsync({
    'FasterOne-Regular': require('../assets/fonts/FasterOne-Regular.ttf'),
  });
};

const displayIncorrectLoginPassword = (isIncorrect) => {
  console.log({isIncorrect})
  if (isIncorrect === true) {
    return <Text style={styles.redText}>Login ou Mot de passe incorrect</Text>;
  } else {
    return null;
  }
};

const LogIn = ({ navigation }) => {
  const [fontLoaded, setFontLoaded] = useState(false);
  const [inputEmail, setInputEmail] = useState(''); // État pour l'e-mail
  const [inputPassword, setInputPassword] = useState(''); // État pour le mot de passe
  const [isIncorrect, setIsIncorrect] = useState(false);

  useEffect(() => {
    fetchFonts().then(() => {
      setFontLoaded(true);
    });
  }, []);

  if (!fontLoaded) {
    return null;
  }

  async function PostLogin() {
    console.log(inputEmail, inputPassword);

    try {
      let response = await fetch('https://masurao.fr/api/employees/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Group-Authorization': 'e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ'
        },
        body: JSON.stringify({
          email: inputEmail,
          password: inputPassword,
        }),
      });
      let json = await response.json();
      console.log(json);
      if (response.status === 200) {
        navigation.navigate('HomePage');
      } else {
        console.log('Login ou Mot de passe incorrect');
        setIsIncorrect(true);
      }
    } catch (error) {
        console.error(error);
    }
  }

  return (
    <LinearGradient
      colors={['#4c669f', '#3b5998', '#192f6a']}
      style={styles.container}>
      <Image
        source={require('../assets/trombone.png')}
        style={{ width: 200, height: 200, resizeMode: 'contain' }}
      />
      <Header>
        <Text style={[styles.text, { fontFamily: 'FasterOne-Regular' }]}>
          Trombonoscope
        </Text>
      </Header>
      <LineJump />
      <LineJump />
      <LineJump />
      {displayIncorrectLoginPassword(isIncorrect)}
      <SimpleInput
        placeholder="E-mail"
        height={50}
        value={inputEmail}
        onChangeText={(text) => setInputEmail(text)}
      />
      <LineJump />
      <SimpleInput
        placeholder="Mot de passe"
        height={50}
        secureTextEntry={true}
        value={inputPassword}
        onChangeText={(text) => setInputPassword(text)}
      />
      <LineJump />
      <LineJump />
      <LineJump />
      <ButtonFull text="Se connecter" onPress={PostLogin} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: '5%',
    justifyContent: 'flex-end',
    paddingBottom: '20%',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  redText: {
    fontSize: 16,
    color: 'red',
    marginVertical: 5,
  }
});

export default LogIn;
