import React from 'react';
import {View, StyleSheet} from 'react-native';
import AppNavigator from '@navigation/AppNavigator';
import {COLORS} from '@constants';

const App: React.FC = () => {
  return (
    <View style={styles.container}>
      <AppNavigator />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default App;

