import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Header } from '../components/Header';
import { LineJump } from '../components/LineJump';
import { RadioButton } from 'react-native-paper';
import { RadioList } from '../components/Radio';


const meteo = [
    {id :'yes', value: 'Autoriser'},
    {id: "no", value: "Refuser"},
  ];

const mail = [
    {id :'yes', value: 'Autoriser'},
    {id: "no", value: "Refuser"},
    ];

const chat = [
    {id :'yes', value: 'Autoriser'},
    {id: "no", value: "Refuser"},
]

const fichier = [
    {id :'yes', value: 'Autoriser'},
    {id: "no", value: "Refuser"},
]


const Profile = ({ navigation }) => {
  return (
    <LinearGradient
      colors={['#4c669f', '#3b5998', '#192f6a']}
      style={styles.container}>
        <Header>
        <Text style={[styles.text, { fontFamily: 'FasterOne-Regular' }]}>Trombonoscope</Text>
      </Header>
      <LineJump /><LineJump /><LineJump /><LineJump/>
        <Text style={styles.text}>Votre profil</Text>
        <View style={{flexDirection: 'row', alignItems: "flex-start", width: "90%", marginTop: "10%"}}>
            <Image source={require('../assets/tom.jpg')} style={{ width: 150, height: 150, resizeMode: "cover", aspectRatio: 1/1, borderRadius: 100}} />
            <View style={{marginLeft: "8%"}}>
                <Text style={{fontSize: 12, marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Prénom</Text>
                <Text style={{fontSize: 16, fontWeight: "bold", marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Tom</Text>
                <Text style={{fontSize: 12, marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Nom</Text>
                <Text style={{fontSize: 16, fontWeight: "bold", marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Hanks</Text>
                <Text style={{fontSize: 12, marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Poste de Travail</Text>
                <Text style={{fontSize: 16, fontWeight: "bold", marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Directeur Commercial</Text>
            </View>
        </View>
        <View style={{alignSelf: "flex-start", alignItems: "flex-start", width: "80%", marginTop: "15%", 
        backgroundColor: "#5034FF", justifyContent: "center", padding: "3%", borderRadius: 10}}>
            <Text style={{fontSize: 18, marginLeft: "5%", color: "#FFF", fontWeight: "bold"}}>Widgets et personalisation</Text>
        </View>
        <LineJump />
        <View style={{alignItems: "flex-start", alignSelf: "flex-start"}}>
            <Text style={{fontSize: 16, marginLeft: "5%", marginTop: "5%", color: "#FFF", fontWeight: "bold"}}>Afficher la météo</Text>
            <RadioList data={meteo} />
            <Text style={{fontSize: 16, marginLeft: "5%", marginTop: "5%", color: "#FFF", fontWeight: "bold"}}>Autoriser les contacts par mail</Text>
            <RadioList data={mail} />
            <Text style={{fontSize: 16, marginLeft: "5%", marginTop: "5%", color: "#FFF", fontWeight: "bold"}}>Autoriser les contacts via le chat</Text>
            <RadioList data={chat} />
            <Text style={{fontSize: 16, marginLeft: "5%", marginTop: "5%", color: "#FFF", fontWeight: "bold"}}>Afficher l'explorateur de fichiers</Text>
            
            <RadioList data={fichier} />
        </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: '5%',
    justifyContent: 'flex-start',
    paddingBottom: '30%',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default Profile;
