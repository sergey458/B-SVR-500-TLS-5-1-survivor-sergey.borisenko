import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { ScrollView } from 'react-native'
import { Image } from 'react-native'
//import emailImage from './assets/mail.png'

const names = ["bob", "alice", "john", "eric"];

const HomePage = ({ navigation }) => {

  const handlePress = () => {
    console.log('Bouton pressé !');
  };

  const goprofile = () => {
    navigation.navigate('Profile');
  };

    return (
  
      <View style={styles.background}>
      <View style={styles.headerRectangle}>
        <Text style={styles.logo}> TROMBONOSCOPE </Text>
        <TouchableOpacity onPress={goprofile}>
          <Image
            style={styles.youPage}
            source={require('../assets/person.png')}
          />
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.scrollView}>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
            <View style={styles.menu}>
              <TouchableOpacity onPress={handlePress}>
                <Image
                  source={require('../assets/folder.png')}
                  style={styles.files}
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Golsing</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
        <View>
          <TouchableOpacity style={styles.button} onPress={handlePress}>
            <Image
              source={require('../assets/gosling.jpg')}
              style={styles.photoProfil}
            />
            <Text style={styles.text}>Ryan Gosling</Text>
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
        </View>
          <View style={styles.footerRectangle} />
      </ScrollView>
      </View>
  
    );
  }
  
  const styles = StyleSheet.create({
    headerRectangle: {
      height: 100,
      width: 395,
      backgroundColor: 'royalblue',
      alignSelf: 'center',
      borderRadius: 5,
      marginVertical: 30,
      marginBottom: 'auto',
  
      alignItems: 'flex-end',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    logo: {
      color: 'white',
      fontSize: 30,
      alignSelf: 'center',
    },
    youPage: {
      //backgroundColor: 'red',
      height: 80,
      width: 80,
      borderRadius: 30,
      marginHorizontal: 10,
      marginVertical: 10,
      alignSelf: 'center',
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
