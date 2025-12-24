import React, { useEffect } from 'react';
import { AppState } from 'react-native';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { store } from './src/app/store';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => {
      console.log('App state:', state);
    });
    return () => sub.remove();
  }, []);

  return (
    <Provider store={store}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </Provider>
  );
}