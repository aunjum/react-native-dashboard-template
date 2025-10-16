# Windows Configuration

To add Windows support to this project, run the following command:

```bash
npx react-native-windows-init --overwrite
```

This will generate the necessary Windows-specific files and configurations.

## Building for Windows

After initializing Windows support, you can build and run the app with:

```bash
npx react-native run-windows
```

## Requirements

- Windows 10 or later
- Visual Studio 2019 or later with:
  - Universal Windows Platform development
  - Desktop development with C++
- Node.js 16 or later

## Additional Configuration

The Windows app will use the same React Native code as other platforms, with platform-specific adjustments handled automatically through the React Native Windows framework.

