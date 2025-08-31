import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
} from 'react-native';

const AssetLibraryScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Assets', icon: '📦' },
    { id: 'models', name: '3D Models', icon: '🏗️' },
    { id: 'textures', name: 'Textures', icon: '🎨' },
    { id: 'sounds', name: 'Sounds', icon: '🔊' },
    { id: 'scripts', name: 'Scripts', icon: '📝' },
  ];

  const assets = [
    {
      id: '1',
      name: 'Basic Cube',
      category: 'models',
      thumbnail: '⬜',
      description: 'A simple cube model',
      tags: ['basic', 'cube', 'geometry'],
    },
    {
      id: '2',
      name: 'Wood Texture',
      category: 'textures',
      thumbnail: '🪵',
      description: 'Realistic wood texture',
      tags: ['wood', 'texture', 'natural'],
    },
    {
      id: '3',
      name: 'Explosion Sound',
      category: 'sounds',
      thumbnail: '💥',
      description: 'Explosion sound effect',
      tags: ['explosion', 'sound', 'effect'],
    },
    {
      id: '4',
      name: 'Player Controller',
      category: 'scripts',
      thumbnail: '🎮',
      description: 'Basic player movement script',
      tags: ['player', 'movement', 'controller'],
    },
  ];

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         asset.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || asset.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Asset Library</Text>
        <TouchableOpacity style={styles.uploadButton}>
          <Text style={styles.uploadButtonText}>📤 Upload Asset</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search assets..."
          placeholderTextColor="#666666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.mainContent}>
        <View style={styles.sidebar}>
          <Text style={styles.sidebarTitle}>Categories</Text>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryItem,
                selectedCategory === category.id && styles.selectedCategory,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView style={styles.assetGrid}>
          <View style={styles.assetList}>
            {filteredAssets.map((asset) => (
              <TouchableOpacity key={asset.id} style={styles.assetCard}>
                <View style={styles.assetThumbnail}>
                  <Text style={styles.thumbnailText}>{asset.thumbnail}</Text>
                </View>
                <View style={styles.assetInfo}>
                  <Text style={styles.assetName}>{asset.name}</Text>
                  <Text style={styles.assetDescription}>{asset.description}</Text>
                  <View style={styles.assetTags}>
                    {asset.tags.map((tag, index) => (
                      <View key={index} style={styles.tag}>
                        <Text style={styles.tagText}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                <TouchableOpacity style={styles.addButton}>
                  <Text style={styles.addButtonText}>+</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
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
  uploadButton: {
    backgroundColor: '#00a8ff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  uploadButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  searchContainer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  searchInput: {
    backgroundColor: '#1a1a1a',
    color: '#ffffff',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333333',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 200,
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRightWidth: 1,
    borderRightColor: '#333333',
  },
  sidebarTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedCategory: {
    backgroundColor: '#00a8ff',
  },
  categoryIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  categoryName: {
    color: '#ffffff',
    fontSize: 14,
  },
  assetGrid: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },
  assetList: {
    padding: 20,
  },
  assetCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333333',
  },
  assetThumbnail: {
    width: 60,
    height: 60,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  thumbnailText: {
    fontSize: 30,
  },
  assetInfo: {
    flex: 1,
  },
  assetName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  assetDescription: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 10,
  },
  assetTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#00a8ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  tagText: {
    color: '#ffffff',
    fontSize: 12,
  },
  addButton: {
    backgroundColor: '#28a745',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default AssetLibraryScreen;
