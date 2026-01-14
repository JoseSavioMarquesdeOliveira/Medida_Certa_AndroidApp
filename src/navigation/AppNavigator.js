
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import MainScreen from '../screens/MainScreen';
import CatalogScreen from '../screens/CatalogScreen';
import CalendarScreen from '../screens/CalendarScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Orçamentos') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else if (route.name === 'Catálogo') {
            iconName = focused ? 'library' : 'library-outline';
          } else if (route.name === 'Calendário') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Configurações') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#102a43',
        tabBarInactiveTintColor: '#627d98',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#d9e2ec',
        },
        headerShown: false, // We will use a custom global header
      })}
    >
      <Tab.Screen name="Orçamentos" component={MainScreen} />
      <Tab.Screen name="Catálogo" component={CatalogScreen} />
      <Tab.Screen name="Calendário" component={CalendarScreen} />
      <Tab.Screen name="Configurações" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default AppNavigator;
