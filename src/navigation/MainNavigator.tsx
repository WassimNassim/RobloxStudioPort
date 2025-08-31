import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import SceneEditorScreen from '../screens/SceneEditorScreen';
import ScriptEditorScreen from '../screens/ScriptEditorScreen';
import AssetLibraryScreen from '../screens/AssetLibraryScreen';
import ProjectManagerScreen from '../screens/ProjectManagerScreen';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

const MainStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#1a1a1a' },
      headerTintColor: '#ffffff',
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="SceneEditor" component={SceneEditorScreen} />
    <Stack.Screen name="ScriptEditor" component={ScriptEditorScreen} />
    <Stack.Screen name="AssetLibrary" component={AssetLibraryScreen} />
    <Stack.Screen name="ProjectManager" component={ProjectManagerScreen} />
  </Stack.Navigator>
);

const MainNavigator = () => (
  <Drawer.Navigator
    screenOptions={{
      headerShown: false,
      drawerStyle: { backgroundColor: '#2a2a2a' },
      drawerLabelStyle: { color: '#ffffff' },
      drawerActiveTintColor: '#00a8ff',
    }}
  >
    <Drawer.Screen name="Main" component={MainStack} />
  </Drawer.Navigator>
);

export default MainNavigator;
