import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS, SIZES, SPACING} from '@constants';
import {formatNumber, formatCurrency, formatPercentage} from '@utils/helpers';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  trend?: number;
  icon?: React.ReactNode;
  valuePrefix?: string;
  valueType?: 'number' | 'currency' | 'percentage';
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  icon,
  valuePrefix = '',
  valueType = 'number',
}) => {
  const formatValue = () => {
    if (typeof value === 'string') return value;

    switch (valueType) {
      case 'currency':
        return formatCurrency(value);
      case 'percentage':
        return formatPercentage(value);
      default:
        return valuePrefix + formatNumber(value);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {icon && <View style={styles.icon}>{icon}</View>}
      </View>

      <Text style={styles.value}>{formatValue()}</Text>

      {(subtitle || trend !== undefined) && (
        <View style={styles.footer}>
          {trend !== undefined && (
            <View style={styles.trendContainer}>
              <Text style={[styles.trend, trend >= 0 ? styles.trendUp : styles.trendDown]}>
                {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
              </Text>
            </View>
          )}
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    minWidth: 200,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  icon: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontSize: SIZES.fontXxl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  trendContainer: {
    marginRight: SPACING.sm,
  },
  trend: {
    fontSize: SIZES.fontSm,
    fontWeight: '600',
  },
  trendUp: {
    color: COLORS.text,
  },
  trendDown: {
    color: COLORS.textSecondary,
  },
  subtitle: {
    fontSize: SIZES.fontXs,
    color: COLORS.textLight,
  },
});

export default StatCard;

