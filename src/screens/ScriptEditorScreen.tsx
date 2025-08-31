import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';

const ScriptEditorScreen: React.FC = () => {
  const [code, setCode] = useState(`-- Roblox Script Example
local Players = game:GetService("Players")
local player = Players.LocalPlayer

-- Create a simple part
local part = Instance.new("Part")
part.Position = Vector3.new(0, 5, 0)
part.Size = Vector3.new(4, 1, 4)
part.BrickColor = BrickColor.new("Bright blue")
part.Parent = workspace

print("Script executed successfully!")`);

  const [selectedScript, setSelectedScript] = useState('script1');
  const [isRunning, setIsRunning] = useState(false);

  const scripts = [
    { id: 'script1', name: 'Main Script', type: 'LocalScript' },
    { id: 'script2', name: 'Server Script', type: 'Script' },
    { id: 'script3', name: 'Module Script', type: 'ModuleScript' },
  ];

  const runScript = () => {
    setIsRunning(true);
    // Execute Lua script
    setTimeout(() => {
      setIsRunning(false);
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Script Editor</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={[styles.runButton, isRunning && styles.runningButton]}
            onPress={runScript}
            disabled={isRunning}
          >
            <Text style={styles.runButtonText}>
              {isRunning ? 'Running...' : '▶️ Run'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>💾 Save</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.mainContent}>
        <View style={styles.scriptList}>
          <Text style={styles.scriptListTitle}>Scripts</Text>
          {scripts.map((script) => (
            <TouchableOpacity
              key={script.id}
              style={[
                styles.scriptItem,
                selectedScript === script.id && styles.selectedScript,
              ]}
              onPress={() => setSelectedScript(script.id)}
            >
              <Text style={styles.scriptName}>{script.name}</Text>
              <Text style={styles.scriptType}>{script.type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.editorContainer}>
          <View style={styles.editorHeader}>
            <Text style={styles.editorTitle}>Code Editor</Text>
            <View style={styles.editorControls}>
              <TouchableOpacity style={styles.controlButton}>
                <Text style={styles.controlButtonText}>📋 Copy</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.controlButton}>
                <Text style={styles.controlButtonText}>📋 Paste</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <ScrollView style={styles.codeContainer}>
            <TextInput
              style={styles.codeInput}
              value={code}
              onChangeText={setCode}
              multiline
              textAlignVertical="top"
              placeholder="Enter your Lua code here..."
              placeholderTextColor="#666666"
            />
          </ScrollView>
        </View>

        <View style={styles.outputPanel}>
          <Text style={styles.outputTitle}>Output</Text>
          <ScrollView style={styles.outputContainer}>
            <Text style={styles.outputText}>
              > Script loaded successfully{'\n'}
              > Ready to run{'\n'}
              {isRunning && '> Executing script...{'\n'}'}
            </Text>
          </ScrollView>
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
  headerButtons: {
    flexDirection: 'row',
  },
  runButton: {
    backgroundColor: '#00a8ff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 10,
  },
  runningButton: {
    backgroundColor: '#666666',
  },
  runButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
  },
  scriptList: {
    width: 200,
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRightWidth: 1,
    borderRightColor: '#333333',
  },
  scriptListTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  scriptItem: {
    padding: 12,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedScript: {
    backgroundColor: '#00a8ff',
  },
  scriptName: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  scriptType: {
    color: '#888888',
    fontSize: 12,
    marginTop: 4,
  },
  editorContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  editorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  editorTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  editorControls: {
    flexDirection: 'row',
  },
  controlButton: {
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 8,
  },
  controlButtonText: {
    color: '#ffffff',
    fontSize: 12,
  },
  codeContainer: {
    flex: 1,
    padding: 15,
  },
  codeInput: {
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'monospace',
    lineHeight: 20,
  },
  outputPanel: {
    width: 300,
    backgroundColor: '#1a1a1a',
    borderLeftWidth: 1,
    borderLeftColor: '#333333',
  },
  outputTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  outputContainer: {
    flex: 1,
    padding: 15,
  },
  outputText: {
    color: '#00ff00',
    fontSize: 12,
    fontFamily: 'monospace',
    lineHeight: 18,
  },
});

export default ScriptEditorScreen;
