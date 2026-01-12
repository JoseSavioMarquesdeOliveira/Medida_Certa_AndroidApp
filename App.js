import React, { useState, useEffect } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { initDatabase, getConfig } from './src/db';
import WelcomeScreen from './src/screens/WelcomeScreen';
import ConfigScreen from './src/screens/ConfigScreen';
import MainScreen from './src/screens/MainScreen';
import CreateProjectScreen from './src/screens/CreateProjectScreen';

const Stack = createStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await initDatabase();
        const config = await getConfig();
        if (config) {
          setIsConfigured(true);
        }
      } catch (error) {
        console.error("Failed to initialize the app:", error);
        // Handle initialization error, maybe show an error message
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName={isConfigured ? 'Main' : 'Welcome'}
        screenOptions={{ headerShown: false }} // Oculta o cabeçalho padrão por padrão
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Config" component={ConfigScreen} />
        <Stack.Screen name="Main" component={MainScreen} />
        <Stack.Screen 
            name="CreateProject" 
            component={CreateProjectScreen} 
            options={{ 
                headerShown: true,
                title: 'Novo Projeto',
                headerStyle: {
                    backgroundColor: '#f0f4f8',
                },
                headerTintColor: '#102a43',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});