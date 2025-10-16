# Dashboard App - Multi-Platform React Native Application

A comprehensive, production-ready dashboard application built with React Native that supports Android, iOS, Windows, macOS, Web, and Linux platforms.

## 🚀 Features

- **Multi-Platform Support**: Works on Android, iOS, Windows, macOS, Web, and Linux
- **Responsive Design**: Adapts to different screen sizes and devices
- **Dashboard Analytics**: Real-time statistics and data visualization
- **API Integration**: Built-in API service layer with authentication
- **Modern UI**: Clean, professional interface using React Native Paper
- **Type Safety**: Full TypeScript support
- **Navigation**: React Navigation with drawer and tab navigation
- **State Management Ready**: Structured for easy state management integration
- **Offline Storage**: AsyncStorage integration for data persistence

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### General Requirements
- **Node.js**: Version 16 or later
- **npm** or **yarn**: Latest version
- **Git**: For version control

### Platform-Specific Requirements

#### Android
- Android Studio (latest version)
- Android SDK (API 21 or higher)
- Java Development Kit (JDK) 11 or later
- Android Emulator or physical device

#### iOS (macOS only)
- Xcode 12 or later
- CocoaPods (`sudo gem install cocoapods`)
- iOS Simulator or physical device
- macOS 10.15 (Catalina) or later

#### Windows
- Windows 10 or later (version 1809 or higher)
- Visual Studio 2019 or later with:
  - Universal Windows Platform development
  - Desktop development with C++
- Windows SDK

#### macOS
- macOS 10.14 (Mojave) or later
- Xcode 12 or later
- CocoaPods

#### Web
- Modern web browser (Chrome, Firefox, Safari, Edge)

#### Linux
- Build through Web platform
- Or use Android emulator on Linux

## 🛠️ Installation

### 1. Clone or navigate to the project directory

```bash
cd dashboard-app
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Platform-Specific Setup

#### For iOS (macOS only)
```bash
cd ios
pod install
cd ..
```

#### For Windows
```bash
npx react-native-windows-init --overwrite
```

#### For macOS
```bash
npx react-native-macos-init
```

## 🏃 Running the Application

### Android

```bash
# Start Metro bundler
npm start

# In another terminal, run Android app
npm run android
# or
npx react-native run-android
```

**Note**: Make sure you have an Android emulator running or a device connected via USB with USB debugging enabled.

### iOS (macOS only)

```bash
# Start Metro bundler
npm start

# In another terminal, run iOS app
npm run ios
# or
npx react-native run-ios
```

**Note**: Make sure you have an iOS simulator running or a device connected.

### Windows

```bash
# Start Metro bundler
npm start

# In another terminal, run Windows app
npm run windows
# or
npx react-native run-windows
```

**Note**: First-time build may take several minutes.

### macOS

```bash
# Start Metro bundler
npm start

# In another terminal, run macOS app
npm run macos
# or
npx react-native run-macos
```

### Web

```bash
npm run web
# or
npx webpack serve --config webpack.config.js
```

The app will open in your browser at `http://localhost:3000`

## 📁 Project Structure

```
dashboard-app/
├── android/                    # Android native code
├── ios/                        # iOS native code
├── windows/                    # Windows native code (after init)
├── macos/                      # macOS native code (after init)
├── web/                        # Web-specific files
├── src/
│   ├── components/            # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── StatCard.tsx
│   │   ├── Loading.tsx
│   │   └── ErrorMessage.tsx
│   ├── screens/               # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── AnalyticsScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── navigation/            # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── services/              # API and business logic
│   │   ├── api.service.ts
│   │   ├── auth.service.ts
│   │   └── dashboard.service.ts
│   ├── utils/                 # Utility functions
│   │   ├── responsive.ts
│   │   ├── helpers.ts
│   │   └── storage.ts
│   ├── constants/             # App constants
│   │   └── index.ts
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts
│   └── App.tsx               # Root component
├── index.js                   # Entry point for native platforms
├── index.web.js               # Entry point for web
├── package.json               # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── babel.config.js           # Babel configuration
├── metro.config.js           # Metro bundler configuration
├── webpack.config.js         # Webpack configuration for web
└── README.md                 # This file
```

## 🎨 Customization

### Changing Theme Colors

Edit `src/constants/index.ts` to customize the app's color scheme:

```typescript
export const COLORS = {
  primary: '#6366f1',      // Change primary color
  secondary: '#8b5cf6',    // Change secondary color
  // ... other colors
};
```

### API Configuration

Update the API base URL in `src/constants/index.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api-url.com',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
};
```

### Adding New Screens

1. Create a new screen component in `src/screens/`
2. Add the screen to the navigation in `src/navigation/AppNavigator.tsx`
3. Update the `NavigationParams` type in `src/types/index.ts`

## 🔧 Building for Production

### Android

```bash
cd android
./gradlew assembleRelease
# APK will be in: android/app/build/outputs/apk/release/
```

### iOS (macOS only)

1. Open `ios/DashboardApp.xcworkspace` in Xcode
2. Select your team and signing certificates
3. Select "Generic iOS Device" or your device
4. Product > Archive
5. Follow the prompts to upload to App Store or export

### Windows

```bash
npx react-native run-windows --release
```

### macOS

```bash
npx react-native run-macos --release
```

### Web

```bash
npm run build:web
# Build output will be in: web-build/
```

## 📦 Key Dependencies

- **react-native**: Core framework
- **react-navigation**: Navigation system
- **react-native-paper**: UI component library
- **axios**: HTTP client for API calls
- **typescript**: Type safety
- **react-native-web**: Web support
- **@react-native-async-storage/async-storage**: Local storage

## 🧪 Testing

```bash
npm test
# or
yarn test
```

## 📝 Scripts Reference

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run windows` - Run on Windows
- `npm run macos` - Run on macOS
- `npm run web` - Run on Web (development)
- `npm run build:web` - Build for Web (production)
- `npm test` - Run tests
- `npm run lint` - Run ESLint

## 🌐 Platform Support Status

| Platform | Status | Notes |
|----------|--------|-------|
| Android  | ✅ Ready | Fully configured |
| iOS      | ✅ Ready | Requires macOS and Xcode |
| Windows  | ⚙️ Setup Required | Run `npx react-native-windows-init` |
| macOS    | ⚙️ Setup Required | Run `npx react-native-macos-init` |
| Web      | ✅ Ready | Webpack configured |
| Linux    | ✅ Ready | Via Web or Android emulator |

## 🔒 Security Notes

- Never commit `.env` files or API keys to version control
- Update `API_CONFIG.BASE_URL` before building for production
- Review and update Android/iOS app permissions as needed
- Implement proper authentication before deploying

## 📱 Responsive Design

The app uses responsive utilities in `src/utils/responsive.ts` to adapt to different screen sizes:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Metro Bundler Issues
```bash
# Clear Metro cache
npm start -- --reset-cache
```

### Android Build Issues
```bash
cd android
./gradlew clean
cd ..
```

### iOS Build Issues
```bash
cd ios
pod deintegrate
pod install
cd ..
```

### Node Modules Issues
```bash
rm -rf node_modules
npm install
```

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check existing issues for solutions
- Review React Native documentation: https://reactnative.dev/

## 🎯 Next Steps

1. **Install dependencies**: `npm install`
2. **Choose your platform**: See "Running the Application" section
3. **Customize the app**: Update colors, API endpoints, and content
4. **Add features**: Build on the existing structure
5. **Test thoroughly**: On all target platforms
6. **Deploy**: Follow platform-specific build instructions

---

**Built with ❤️ using React Native**

