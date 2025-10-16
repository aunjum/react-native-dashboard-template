import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS, SIZES, SPACING} from '@constants';

interface ErrorMessageProps {
  message: string;
  title?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({message, title = 'Error'}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.error + '15',
    borderRadius: SIZES.radiusMd,
    padding: SPACING.lg,
    marginVertical: SPACING.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.error,
  },
  title: {
    fontSize: SIZES.fontMd,
    fontWeight: '700',
    color: COLORS.error,
    marginBottom: SPACING.xs,
  },
  message: {
    fontSize: SIZES.fontSm,
    color: COLORS.text,
  },
});

export default ErrorMessage;

