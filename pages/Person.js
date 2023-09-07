import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Header } from '../components/Header';
import { LineJump } from '../components/LineJump';
import { RadioButton } from 'react-native-paper';
import { RadioList } from '../components/Radio';
import { Image } from 'expo-image';

// const acces_token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk1NzM5MTI3fQ.axMoMzY7EyjAnOP0ZZJU0afOJcGld8VRsQ0QxsFepAM"

const Person = ({ navigation, route }) => {
    const id = route.params.id;
    const acces_token = route.params.token;

    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [work, setWork] = useState('');
    const [email, setEmail] = useState('');
    const [sexe, setSexe] = useState('');
    const [bdate, setBdate] = useState('');

    async function get_info() {
        try {
            let response = await fetch(`https://masurao.fr/api/employees/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Group-Authorization': 'e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ',
                    'Authorization': 'Bearer ' + acces_token
                },
            });
            let json = await response.json();
            console.log(json);
            console.log("id", id);
            if (response.status === 200) {
                console.log("ok");
                setName(json.name);
                setSurname(json.surname);
                setWork(json.work);
                setEmail(json.email);
                setSexe(json.gender);
                setBdate(json.birth_date);
                console.log(name);
            } else {
                console.log("pas ok");
            }
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        get_info();
    }, []);

  return (
    <LinearGradient
      colors={['#4c669f', '#3b5998', '#192f6a']}
      style={styles.container}>
        <Header>
            <Text style={[styles.text, { fontFamily: 'FasterOne-Regular' }]}>Trombonoscope</Text>
      </Header>
      <LineJump /><LineJump /><LineJump /><LineJump/>
        <Text style={styles.text}>{name} {surname}</Text>
        <LineJump />
            <Image source={{
                'method': 'GET',
                'uri': `https://masurao.fr/api/employees/${id}/image`,
                headers: {'Content-Type': 'image/png',
                'X-Group-Authorization': 'e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ',
                'Authorization': 'Bearer ' + acces_token,
                'accept': 'image/png'}
            }} style={{ width: 200, height: 200, resizeMode: "cover", aspectRatio: 1/1, borderRadius: 100, alignSelf: "center"}} />
            <ScrollView style={{ height: 200, width: "100%"}}>
                <Text style={{fontSize: 12, marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Prénom</Text>
                <Text style={{fontSize: 16, fontWeight: "bold", marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>{name}</Text>
                <Text style={{fontSize: 12, marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Nom</Text>
                <Text style={{fontSize: 16, fontWeight: "bold", marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>{surname}</Text>
                <Text style={{fontSize: 12, marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Poste de Travail</Text>
                <Text style={{fontSize: 16, fontWeight: "bold", marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>{work}</Text>
                <Text style={{fontSize: 12, marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>Date de naissance</Text>
                <Text style={{fontSize: 16, fontWeight: "bold", marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>{bdate}</Text>
                <Text style={{fontSize: 12, marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>email</Text>
                <Text style={{fontSize: 16, fontWeight: "bold", marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>{email}</Text>
                <Text style={{fontSize: 12, marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>sexe</Text>
                <Text style={{fontSize: 16, fontWeight: "bold", marginLeft: "5%", marginTop: "5%", color: "#FFF"}}>{sexe}</Text>
            </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: 'center',
    padding: '5%',
    justifyContent: 'flex-start',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    alignSelf: 'center',
  },
});

export default Person;
