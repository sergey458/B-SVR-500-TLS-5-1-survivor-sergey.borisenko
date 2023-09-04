import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const HomePage = ({navigation}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bienvenue sur la page Home !</Text>
      <Button title="Go to Log In Page" onPress={() => navigation.navigate('LogIn')} />
      <Button title="Go to Profile Page" onPress={() => navigation.navigate('Profile')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default HomePage;
