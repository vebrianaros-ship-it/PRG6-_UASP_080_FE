import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../pages/HomeScreen';
import DePalaceScreen from '../pages/PeopleScreen';
import FormDePalaceScreen from '../pages/FormPeopleScreen';
import DeMomentScreen from '../pages/TrackerScreen';
import FormDeMomentScreen from '../pages/FormTrackerScreen';
import DeMomentDetailScreen from '../pages/TrackerDetailScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#2c3e50' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'PRG6 UAS - XXX' }}
      />
      <Stack.Screen
        name="DePalace"
        component={DePalaceScreen}
        options={{ title: 'Daftar Lokasi (DePalace)' }}
      />
      <Stack.Screen
        name="FormDePalace"
        component={FormDePalaceScreen}
        options={{ title: 'Form Lokasi' }}
      />
      <Stack.Screen
        name="DeMoment"
        component={DeMomentScreen}
        options={{ title: 'Daftar Momen (DeMoment)' }}
      />
      <Stack.Screen
        name="FormDeMoment"
        component={FormDeMomentScreen}
        options={{ title: 'Tambah Momen' }}
      />
      <Stack.Screen
        name="DeMomentDetail"
        component={DeMomentDetailScreen}
        options={{ title: 'Detail Momen' }}
      />
    </Stack.Navigator>
  );
}
