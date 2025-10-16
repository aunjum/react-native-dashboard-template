import React, {useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

// Import screens
import SignInScreen from '@screens/SignInScreen';
import SignUpScreen from '@screens/SignUpScreen';
import HomeScreen from '@screens/HomeScreen';
import DashboardScreen from '@screens/DashboardScreen';
import AnalyticsScreen from '@screens/AnalyticsScreen';
import SettingsScreen from '@screens/SettingsScreen';
import ProfileScreen from '@screens/ProfileScreen';

const Stack = createStackNavigator();

/**
 * Auth Stack (Sign In, Sign Up)
 */
const AuthStack = ({onSignIn}: {onSignIn: () => void}) => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="SignIn">
        {props => <SignInScreen {...props} onSignIn={onSignIn} />}
      </Stack.Screen>
      <Stack.Screen name="SignUp">
        {props => <SignUpScreen {...props} onSignUp={onSignIn} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

/**
 * Main App Stack (Dashboard screens)
 */
const MainStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Analytics" component={AnalyticsScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
};

/**
 * Root Navigator with Auth State Management
 */
const AppNavigator = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSignIn = () => {
    setIsAuthenticated(true);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
  };

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStack /> : <AuthStack onSignIn={handleSignIn} />}
    </NavigationContainer>
  );
};

export default AppNavigator;
