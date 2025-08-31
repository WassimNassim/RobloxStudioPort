# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Prerequisites
- Node.js 16+ installed
- Android Studio with Android SDK
- Android device or emulator

### 2. Install Dependencies
```bash
./install.sh
```

### 3. Start Development
```bash
# Terminal 1: Start Metro bundler
npm start

# Terminal 2: Run on Android
npm run android
```

### 4. First Steps
1. **Create a Project**: Use Project Manager to create your first game
2. **Add Objects**: Use Scene Editor to add 3D objects
3. **Write Scripts**: Use Script Editor to add game logic
4. **Test Game**: Use the Play button to test your creation

## 🎯 Key Features to Try

### Scene Editor
- Touch and drag to rotate camera
- Pinch to zoom in/out
- Tap objects to select them
- Use toolbar tools to manipulate objects

### Script Editor
- Write Lua code with syntax highlighting
- Use the Run button to execute scripts
- View output in the console panel
- Save scripts for later use

### Asset Library
- Browse built-in 3D models
- Search for specific assets
- Add assets to your project
- Organize by category

## 🔧 Troubleshooting

### Common Issues
- **Metro not starting**: Run `npx react-native start --reset-cache`
- **Build fails**: Run `cd android && ./gradlew clean`
- **App crashes**: Check device logs with `adb logcat`

### Performance Tips
- Keep scenes under 100 objects for smooth performance
- Use simple geometries for mobile devices
- Enable hardware acceleration in device settings

## 📚 Next Steps

- Read the full README.md for detailed documentation
- Check out the example projects in the assets folder
- Join our community for support and tips
- Contribute to the project on GitHub

---

**Happy Game Making! 🎮**
