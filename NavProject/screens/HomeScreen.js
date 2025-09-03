import React from 'react';
import { View, Text, Button, Image, ScrollView, StyleSheet } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.welcome}>Welcome to the Home Screen!</Text>
        <Image
          source={{ uri: 'https://1000logos.net/wp-content/uploads/2017/02/Apple-Logosu.png' }}
          style={styles.logo}
        />
        <Button
          title="Go Back to Login"
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    alignItems: 'center',
    padding: 16,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
});

export default HomeScreen;