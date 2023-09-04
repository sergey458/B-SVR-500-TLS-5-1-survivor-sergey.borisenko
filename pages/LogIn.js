import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SimpleInput } from '../components/Input';

const LogIn = ({ navigation }) => {
  return (
    <LinearGradient
      colors={['#4c669f', '#3b5998', '#192f6a']}
      style={styles.container}>
      {/* <Text style={styles.text}>Log In Page</Text>
      <Button title="Go to Home Page" onPress={() => navigation.navigate('HomePage')} /> */}
        <SimpleInput placeholder="E-mail" height='6%'/>
        <SimpleInput placeholder="Mot de passe" height='6%'/>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default LogIn;
