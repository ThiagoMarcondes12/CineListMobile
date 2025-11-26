import React from 'react';
import { createBottomTabNavigator, BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from './AppNavigator'; // Importar RootStackParamList

import HomeScreen from '../screens/Home/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AddMovieScreen from '../screens/Movies/AddMovieScreen';

export type RootTabParamList = {
  Home: undefined;
  AddMovie: undefined;
  Profile: undefined;
};

export type TabNavigatorNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<RootTabParamList>,
  StackNavigationProp<RootStackParamList>
>;

const Tab = createBottomTabNavigator<RootTabParamList>();

const TabNavigator = () => { // Remover '{ navigation }' pois não é usado diretamente aqui
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="AddMovie" component={AddMovieScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;