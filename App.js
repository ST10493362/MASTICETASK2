import * as React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Death Note</Text>
      <Text style={styles.subheading}>Anime Book Overview</Text>
      <Text style={styles.text}>
        Death Note is a popular Japanese manga and anime series about a high school student named Light Yagami who discovers a supernatural notebook that allows him to kill anyone by writing their name in it.
      </Text>
    </View>
  );
}

function BooksScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Page is coming.</Text>
    </View>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Books" component={BooksScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
});




    