import React, { useState, useEffect } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { initDatabase, getProfile } from './src/db';
import AppNavigator from './src/navigation/AppNavigator';
import GlobalHeader from './src/components/GlobalHeader'; // Importa o cabeçalho global
import WelcomeScreen from './src/screens/WelcomeScreen';
import ConfigScreen from './src/screens/ConfigScreen';
import CreateBudgetScreen from './src/screens/CreateBudgetScreen';
import BudgetDetailScreen from './src/screens/BudgetDetailScreen';
import BudgetItemFormScreen from './src/screens/BudgetItemFormScreen';
import BudgetObservationFormScreen from './src/screens/BudgetObservationFormScreen';
import CatalogItemFormScreen from './src/screens/CatalogItemFormScreen';
import MeasurementFormulaScreen from './src/screens/MeasurementFormulaScreen';
import MeasurementFormulaFormScreen from './src/screens/MeasurementFormulaFormScreen';
import CalendarEventFormScreen from './src/screens/CalendarEventFormScreen';
import EditBudgetDetailsScreen from './src/screens/EditBudgetDetailsScreen';

const Stack = createStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await initDatabase();
        const profile = await getProfile();
        if (profile) {
          setIsConfigured(true);
        }
      } catch (error) {
        console.error("Failed to initialize the app:", error);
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
        initialRouteName={isConfigured ? 'App' : 'Welcome'}
        screenOptions={{
          headerShown: false, // Oculta cabeçalhos por padrão
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Config" component={ConfigScreen} />
        <Stack.Screen
          name="App"
          component={AppNavigator}
          options={{
            header: (props) => <GlobalHeader {...props} />,
            headerShown: true,
          }}
        />
        <Stack.Screen
            name="CreateBudget"
            component={CreateBudgetScreen}
            options={{
                headerShown: true,
                title: 'Novo Orçamento',
                headerStyle: {
                    backgroundColor: '#f0f4f8',
                },
                headerTintColor: '#102a43',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        />
        <Stack.Screen
            name="BudgetDetail"
            component={BudgetDetailScreen}
            options={({ route }) => ({
                headerShown: true,
                title: route.params.budgetTitle || 'Detalhes do Orçamento', // Dynamic title
                headerStyle: {
                    backgroundColor: '#f0f4f8',
                },
                headerTintColor: '#102a43',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            })}
        />
        <Stack.Screen
            name="BudgetItemForm"
            component={BudgetItemFormScreen}
            options={({ route }) => ({
                headerShown: true,
                title: route.params.item ? 'Editar Item' : 'Adicionar Item',
                headerStyle: {
                    backgroundColor: '#f0f4f8',
                },
                headerTintColor: '#102a43',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            })}
        />
        <Stack.Screen
            name="BudgetObservationForm"
            component={BudgetObservationFormScreen}
            options={({ route }) => ({
                headerShown: true,
                title: route.params.observation ? 'Editar Observação' : 'Adicionar Observação',
                headerStyle: {
                    backgroundColor: '#f0f4f8',
                },
                headerTintColor: '#102a43',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            })}
        />
        <Stack.Screen
            name="CatalogItemForm"
            component={CatalogItemFormScreen}
            options={({ route }) => ({
                headerShown: true,
                title: route.params?.item ? 'Editar Item do Catálogo' : 'Adicionar Item ao Catálogo',
                headerStyle: {
                    backgroundColor: '#f0f4f8',
                },
                headerTintColor: '#102a43',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            })}
        />
        <Stack.Screen
            name="MeasurementFormulas"
            component={MeasurementFormulaScreen}
            options={{
                headerShown: true,
                title: 'Fórmulas de Medida',
                headerStyle: {
                    backgroundColor: '#f0f4f8',
                },
                headerTintColor: '#102a43',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        />
        <Stack.Screen
            name="MeasurementFormulaForm"
            component={MeasurementFormulaFormScreen}
            options={({ route }) => ({
                headerShown: true,
                title: route.params?.formula ? 'Editar Fórmula' : 'Adicionar Fórmula',
                headerStyle: {
                    backgroundColor: '#f0f4f8',
                },
                headerTintColor: '#102a43',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            })}
        />
        <Stack.Screen
            name="CalendarEventForm"
            component={CalendarEventFormScreen}
            options={({ route }) => ({
                headerShown: true,
                title: route.params?.event ? 'Editar Evento' : 'Adicionar Evento',
                headerStyle: {
                    backgroundColor: '#f0f4f8',
                },
                headerTintColor: '#102a43',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            })}
        />
        <Stack.Screen
            name="EditBudgetDetails"
            component={EditBudgetDetailsScreen}
            options={{
                headerShown: true,
                title: 'Editar Orçamento',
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