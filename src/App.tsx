import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { store } from './store/store';
import MainNavigator from './navigation/MainNavigator';
import { StatusBar } from 'react-native';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
        <MainNavigator />
      </NavigationContainer>
    </Provider>
  );
};

export default App;
