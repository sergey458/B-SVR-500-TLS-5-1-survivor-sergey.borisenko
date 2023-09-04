import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const LogIn = ({navigation}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Log In Page</Text>
        <Button title="Go to Home Page" onPress={() => navigation.navigate('HomePage')} />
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

export default LogIn;
