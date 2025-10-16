import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacityProps,
} from 'react-native';
import {COLORS, SIZES, SPACING} from '@constants';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  ...props
}) => {
  const getButtonStyle = () => {
    const styles = [buttonStyles.base];

    // Size styles
    if (size === 'small') styles.push(buttonStyles.small);
    else if (size === 'large') styles.push(buttonStyles.large);
    else styles.push(buttonStyles.medium);

    // Variant styles
    if (variant === 'primary') styles.push(buttonStyles.primary);
    else if (variant === 'secondary') styles.push(buttonStyles.secondary);
    else if (variant === 'outline') styles.push(buttonStyles.outline);
    else if (variant === 'text') styles.push(buttonStyles.text);

    // State styles
    if (disabled || loading) styles.push(buttonStyles.disabled);
    if (fullWidth) styles.push(buttonStyles.fullWidth);

    return styles;
  };

  const getTextStyle = () => {
    const styles = [buttonStyles.baseText];

    if (size === 'small') styles.push(buttonStyles.smallText);
    else if (size === 'large') styles.push(buttonStyles.largeText);
    else styles.push(buttonStyles.mediumText);

    if (variant === 'primary') styles.push(buttonStyles.primaryText);
    else if (variant === 'secondary') styles.push(buttonStyles.secondaryText);
    else if (variant === 'outline') styles.push(buttonStyles.outlineText);
    else if (variant === 'text') styles.push(buttonStyles.textText);

    return styles;
  };

  return (
    <TouchableOpacity
      style={[...getButtonStyle(), style]}
      disabled={disabled || loading}
      {...props}>
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' || variant === 'secondary' ? COLORS.background : COLORS.primary}
        />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const buttonStyles = StyleSheet.create({
  base: {
    borderRadius: SIZES.radiusMd,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  small: {
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.md,
    minHeight: 32,
  },
  medium: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    minHeight: 44,
  },
  large: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    minHeight: 56,
  },
  primary: {
    backgroundColor: COLORS.primary,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  secondary: {
    backgroundColor: COLORS.secondary,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  text: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.5,
  },
  fullWidth: {
    width: '100%',
  },
  baseText: {
    fontWeight: '600',
  },
  smallText: {
    fontSize: SIZES.fontSm,
  },
  mediumText: {
    fontSize: SIZES.fontMd,
  },
  largeText: {
    fontSize: SIZES.fontLg,
  },
  primaryText: {
    color: COLORS.background,
  },
  secondaryText: {
    color: COLORS.background,
  },
  outlineText: {
    color: COLORS.primary,
  },
  textText: {
    color: COLORS.primary,
  },
});

export default Button;

