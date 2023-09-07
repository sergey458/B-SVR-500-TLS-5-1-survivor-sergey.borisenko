import { View, Text, StyleSheet, Button, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { ScrollView } from 'react-native'
import { Image } from 'expo-image';
import { Header } from '../components/Header';
import { LinearGradient } from 'expo-linear-gradient';
import { LineJump } from '../components/LineJump';

// const acces_token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzQsImVtYWlsIjoib2xpdmVyLmxld2lzQG1hc3VyYW8uanAiLCJuYW1lIjoiT2xpdmVyIiwic3VybmFtZSI6Ikxld2lzIiwiZXhwIjoxNjk1NzM5MTI3fQ.axMoMzY7EyjAnOP0ZZJU0afOJcGld8VRsQ0QxsFepAM"

const HomePage = ({ navigation, route }) => {
  const acces_token = route.params.token;
  const handlePress = () => {
    console.log('Bouton pressé !');
  };

  const goprofile = () => {
    navigation.navigate('Profile');
  };

  const printid = (id) => {
    console.log(id);
  };

  const [employeesList, setEmployeesList] = useState([]);

  async function get_employees() {
    try {
      let response = await fetch('https://masurao.fr/api/employees', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Group-Authorization': 'e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ',
          'Authorization': 'Bearer ' + acces_token
        },
      });
      let json = await response.json();
      console.log(json);
      if (response.status === 200) {
        console.log("ok employees");
        employees = json.map((employee) => employee);
        setEmployeesList(employees.sort((a, b) => a.surname.localeCompare(b.surname)));
      } else {
        console.log('employees not ok');
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    get_employees();
    printid();

  }, []);

  return (
    <LinearGradient colors={['#4c669f', '#3b5998', '#192f6a']} style={styles.background}>
      <View style={styles.headerRectangle}>
        <Text style={styles.logo}> Trombonoscope </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile', { token: acces_token })}>
          <Image
            style={styles.youPage}
            source={require('../assets/person.png')}
          />
        </TouchableOpacity>
      </View>
      <LineJump />
      <FlatList // Remplacez ScrollView par FlatList
        data={employeesList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Person', { id: item.id, token: acces_token })}>
            <Image
              source={{
                method: 'GET',
                uri: `https://masurao.fr/api/employees/${item.id}/image`,
                headers: {
                  'Content-Type': 'image/png',
                  'X-Group-Authorization': 'e-gTbp--nkdl_26AtxnHLGdonflCTbBOZ',
                  'Authorization': 'Bearer ' + acces_token,
                  'accept': 'image/png'
                }
              }}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>{item.name} {item.surname}</Text>
            <View style={styles.menu}>
              <TouchableOpacity onPress={handlePress}>
                <Image
                  source={require('../assets/mail.png')}
                  style={styles.email}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={handlePress}>
                <Image
                  source={require('../assets/chat.png')}
                  style={styles.message}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={handlePress}>
                <Image
                  source={require('../assets/folder.png')}
                  style={styles.files}
                />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </LinearGradient>
  );
}
  
  const styles = StyleSheet.create({
    headerRectangle: {
      height: "auto",
      width: "90%",
      backgroundColor: '#5034FF',
      alignSelf: 'center',
      borderRadius: 10,
      marginVertical: 30,
      marginBottom: 'auto',
      padding: "4%",
      alignItems: 'flex-end',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    logo: {
      color: 'white',
      fontSize: 24,
      alignSelf: 'center',
      fontWeight: 'bold',
    },
    youPage: {
      //backgroundColor: 'red',
      height: 30,
      width: 30,
      borderRadius: 30,
      alignSelf: 'flex-end',
    },
    button: {
      alignSelf: 'center',
      height: 120,
      width: 375,
      backgroundColor: 'skyblue',
      borderRadius: 10,
  
      alignItems: 'center',
      justifyContent: 'flex-start',
      flexDirection: 'row',
      margin: 5,
    },
    photoProfil: {
      height: 100,
      width: 100,
      borderRadius: 40,
      backgroundColor: 'lightcyan',
      margin: 10,
    },
    text: {
      color: 'black',
      fontSize: 20,
      marginHorizontal: 8,
      marginVertical: 30,
      marginBottom: 'auto',
    },
    menu: {
      height: 43,
      width: 200,
      //backgroundColor: 'lightyellow',
      marginHorizontal: 25,
      marginLeft: 'auto',
      marginTop: 'auto',
  
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      flexDirection: 'row',
    },
    email: {
      height: 40,
      width: 40,
      //backgroundColor: 'red',
    },
    message: {
      height: 40,
      width: 40,
      //backgroundColor: 'green',
    },
    files: {
      height: 40,
      width: 40,
      //backgroundColor: 'black',
    },
    background: {
      backgroundColor: 'lightcyan',
    },
    footerRectangle: {
      //height: 120,
      height: 100,
      width: 400,
      backgroundColor: 'white',
      alignSelf: 'center',
      borderRadius: 5,
      marginBottom: 'auto',
      marginVertical: 10,
    },
  });

export default HomePage;
