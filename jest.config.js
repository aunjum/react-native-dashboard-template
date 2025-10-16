{
  "testMatch": [
    "**/__tests__/**/*.{js,jsx,ts,tsx}",
    "**/*.{spec,test}.{js,jsx,ts,tsx}"
  ],
  "preset": "react-native",
  "moduleFileExtensions": [
    "ts",
    "tsx",
    "js",
    "jsx",
    "json",
    "node"
  ],
  "transformIgnorePatterns": [
    "node_modules/(?!(react-native|@react-native|react-native-.*|@react-navigation)/)"
  ],
  "setupFiles": [
    "./jest.setup.js"
  ],
  "moduleNameMapper": {
    "^@components/(.*)$": "<rootDir>/src/components/$1",
    "^@screens/(.*)$": "<rootDir>/src/screens/$1",
    "^@navigation/(.*)$": "<rootDir>/src/navigation/$1",
    "^@services/(.*)$": "<rootDir>/src/services/$1",
    "^@utils/(.*)$": "<rootDir>/src/utils/$1",
    "^@constants": "<rootDir>/src/constants",
    "^@types": "<rootDir>/src/types",
    "^@assets/(.*)$": "<rootDir>/src/assets/$1"
  }
}

