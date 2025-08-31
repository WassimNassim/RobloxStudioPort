import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { Canvas } from '@react-three/fiber/native';
import { OrbitControls } from '@react-three/drei/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';

const { width, height } = Dimensions.get('window');

const SceneEditorScreen: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState('select');
  const [selectedObject, setSelectedObject] = useState<string | null>(null);

  const tools = [
    { id: 'select', name: 'Select', icon: '👆' },
    { id: 'move', name: 'Move', icon: '✋' },
    { id: 'rotate', name: 'Rotate', icon: '🔄' },
    { id: 'scale', name: 'Scale', icon: '📏' },
    { id: 'create', name: 'Create', icon: '➕' },
  ];

  const primitiveObjects = [
    { id: 'cube', name: 'Cube', icon: '⬜' },
    { id: 'sphere', name: 'Sphere', icon: '⭕' },
    { id: 'cylinder', name: 'Cylinder', icon: '🔲' },
    { id: 'plane', name: 'Plane', icon: '⬛' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Scene Editor</Text>
        <TouchableOpacity style={styles.playButton}>
          <Text style={styles.playButtonText}>▶️ Play</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.toolbar}>
        {tools.map((tool) => (
          <TouchableOpacity
            key={tool.id}
            style={[
              styles.toolButton,
              selectedTool === tool.id && styles.selectedTool,
            ]}
            onPress={() => setSelectedTool(tool.id)}
          >
            <Text style={styles.toolIcon}>{tool.icon}</Text>
            <Text style={styles.toolName}>{tool.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.mainContent}>
        <View style={styles.sceneView}>
          <Canvas style={styles.canvas}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#00a8ff" />
            </mesh>
            <OrbitControls />
          </Canvas>
        </View>

        <View style={styles.sidebar}>
          <Text style={styles.sidebarTitle}>Objects</Text>
          {primitiveObjects.map((obj) => (
            <TouchableOpacity
              key={obj.id}
              style={styles.objectItem}
              onPress={() => {
                // Add object to scene
              }}
            >
              <Text style={styles.objectIcon}>{obj.icon}</Text>
              <Text style={styles.objectName}>{obj.name}</Text>
            </TouchableOpacity>
          ))}

          <Text style={styles.sidebarTitle}>Properties</Text>
          {selectedObject && (
            <View style={styles.properties}>
              <Text style={styles.propertyLabel}>Position</Text>
              <Text style={styles.propertyValue}>X: 0, Y: 0, Z: 0</Text>
              <Text style={styles.propertyLabel}>Rotation</Text>
              <Text style={styles.propertyValue}>X: 0, Y: 0, Z: 0</Text>
              <Text style={styles.propertyLabel}>Scale</Text>
              <Text style={styles.propertyValue}>X: 1, Y: 1, Z: 1</Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  playButton: {
    backgroundColor: '#00a8ff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  playButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  toolbar: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  toolButton: {
    alignItems: 'center',
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
    minWidth: 60,
  },
  selectedTool: {
    backgroundColor: '#00a8ff',
  },
  toolIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  toolName: {
    fontSize: 12,
    color: '#ffffff',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
  },
  sceneView: {
    flex: 1,
    backgroundColor: '#000000',
  },
  canvas: {
    flex: 1,
  },
  sidebar: {
    width: 250,
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderLeftWidth: 1,
    borderLeftColor: '#333333',
  },
  sidebarTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
    marginTop: 20,
  },
  objectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    marginBottom: 8,
  },
  objectIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  objectName: {
    color: '#ffffff',
    fontSize: 14,
  },
  properties: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 8,
  },
  propertyLabel: {
    color: '#888888',
    fontSize: 12,
    marginBottom: 5,
  },
  propertyValue: {
    color: '#ffffff',
    fontSize: 14,
    marginBottom: 15,
  },
});

export default SceneEditorScreen;
