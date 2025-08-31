import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { projects, currentProject } = useSelector((state: RootState) => state.project);

  const menuItems = [
    {
      title: 'Scene Editor',
      description: 'Create and edit 3D scenes',
      icon: '🎮',
      route: 'SceneEditor',
    },
    {
      title: 'Script Editor',
      description: 'Write and edit Lua scripts',
      icon: '📝',
      route: 'ScriptEditor',
    },
    {
      title: 'Asset Library',
      description: 'Browse game assets and models',
      icon: '📚',
      route: 'AssetLibrary',
    },
    {
      title: 'Project Manager',
      description: 'Manage your game projects',
      icon: '📁',
      route: 'ProjectManager',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Roblox Studio</Text>
          <Text style={styles.subtitle}>Android Edition</Text>
        </View>

        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => navigation.navigate(item.route as never)}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuDescription}>{item.description}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {currentProject && (
          <View style={styles.currentProject}>
            <Text style={styles.currentProjectTitle}>Current Project</Text>
            <Text style={styles.currentProjectName}>{currentProject.name}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#888888',
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  menuItem: {
    width: '48%',
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333333',
  },
  menuIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  menuDescription: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 20,
  },
  currentProject: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  currentProjectTitle: {
    fontSize: 16,
    color: '#888888',
    marginBottom: 8,
  },
  currentProjectName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00a8ff',
  },
});

export default HomeScreen;
