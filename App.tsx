/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import DashboardScreen from './src/screens/DashboardScreen';
import { SettingsProvider } from './src/context/SettingsContext';

function App() {
  return (
    <SettingsProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      <DashboardScreen />
    </SettingsProvider>
  );
}

export default App;
