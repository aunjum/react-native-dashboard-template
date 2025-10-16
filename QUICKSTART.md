# Dashboard App - Quick Start Guide

## 🚀 Quick Start (5 Minutes)

This guide will get you up and running quickly on your preferred platform.

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Choose Your Platform

#### 🤖 Android (Recommended for Windows users)

1. Start an Android emulator or connect a device
2. Run:
   ```bash
   npm run android
   ```

#### 🍎 iOS (macOS only)

1. Install iOS dependencies:
   ```bash
   cd ios && pod install && cd ..
   ```
2. Run:
   ```bash
   npm run ios
   ```

#### 🌐 Web (Fastest to test)

```bash
npm run web
```
Opens at http://localhost:3000

#### 🪟 Windows

1. Initialize Windows support (first time only):
   ```bash
   npx react-native-windows-init --overwrite
   ```
2. Run:
   ```bash
   npm run windows
   ```

#### 🖥️ macOS

1. Initialize macOS support (first time only):
   ```bash
   npx react-native-macos-init
   ```
2. Run:
   ```bash
   npm run macos
   ```

### Step 3: Start Developing

The app is now running! You can:

- Edit files in `src/` - changes will hot-reload
- View the dashboard on the home screen
- Navigate between screens using the drawer/tabs
- Check out the analytics and settings screens

## 📱 What You Get

- ✅ Responsive dashboard with statistics
- ✅ Analytics screen with charts
- ✅ Settings and profile screens
- ✅ API integration ready
- ✅ Navigation system configured
- ✅ TypeScript support
- ✅ Modern UI components

## 🔧 Common Issues

### Metro Bundler Won't Start
```bash
npx react-native start --reset-cache
```

### Android Build Fails
```bash
cd android && ./gradlew clean && cd ..
```

### iOS Build Fails
```bash
cd ios && pod install && cd ..
```

### Port Already in Use
```bash
# Kill process on port 8081
npx react-native start --port 8082
```

## 📚 Next Steps

1. **Customize the theme**: Edit `src/constants/index.ts`
2. **Connect your API**: Update `src/services/api.service.ts`
3. **Add new screens**: Create in `src/screens/`
4. **Modify navigation**: Edit `src/navigation/AppNavigator.tsx`

## 🎯 Key Files to Edit

- `src/constants/index.ts` - Colors, sizes, API config
- `src/services/api.service.ts` - API integration
- `src/screens/DashboardScreen.tsx` - Main dashboard
- `src/components/` - UI components

## 💡 Pro Tips

1. Use `npm start` in one terminal, then run platform commands in another
2. Use web version for fastest iteration during development
3. Test on actual devices before releasing
4. Check `README.md` for detailed documentation

---

**Ready to build something amazing! 🚀**

