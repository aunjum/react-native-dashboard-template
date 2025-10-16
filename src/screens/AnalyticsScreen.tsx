import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView, Dimensions} from 'react-native';
import {COLORS, SIZES, SPACING} from '@constants';
import {Card, Loading, ErrorMessage, DashboardLayout} from '@components';
import DashboardService from '@services/dashboard.service';
import {ChartData} from '@types';

interface AnalyticsScreenProps {
  navigation: any;
}

const AnalyticsScreen: React.FC<AnalyticsScreenProps> = ({navigation}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);

  useEffect(() => {
    loadAnalyticsData();
  }, []);

  const loadAnalyticsData = async () => {
    try {
      setError(null);
      const data = await DashboardService.getChartData();
      setChartData(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const maxValue = chartData.length > 0 ? Math.max(...chartData.map((d) => d.value)) : 1;
  const chartHeight = 200;

  if (loading) {
    return (
      <DashboardLayout title="Analytics" navigation={navigation} currentRoute="Analytics">
        <Loading fullScreen />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Analytics" navigation={navigation} currentRoute="Analytics">
      <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Analytics</Text>
        <Text style={styles.subtitle}>Performance metrics and insights</Text>
      </View>

      {error && <ErrorMessage message={error} />}

      <View style={styles.content}>
        <Card title="Monthly Performance" elevated>
          <View style={styles.chartContainer}>
            <View style={styles.chart}>
              {chartData.map((item, index) => {
                const barHeight = (item.value / maxValue) * chartHeight;
                return (
                  <View key={index} style={styles.barContainer}>
                    <View style={styles.barWrapper}>
                      <Text style={styles.valueLabel}>{item.value}</Text>
                      <View
                        style={[
                          styles.bar,
                          {height: barHeight, backgroundColor: COLORS.primary},
                        ]}
                      />
                    </View>
                    <Text style={styles.label}>{item.label}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </Card>

        <Card title="Key Metrics" elevated>
          <View style={styles.metricsGrid}>
            <View style={styles.metric}>
              <Text style={styles.metricValue}>45.2K</Text>
              <Text style={styles.metricLabel}>Page Views</Text>
              <Text style={styles.metricChange}>+12.5%</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricValue}>2.8K</Text>
              <Text style={styles.metricLabel}>Conversions</Text>
              <Text style={styles.metricChange}>+8.3%</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricValue}>6.2%</Text>
              <Text style={styles.metricLabel}>Conversion Rate</Text>
              <Text style={styles.metricChange}>+1.2%</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricValue}>3m 42s</Text>
              <Text style={styles.metricLabel}>Avg. Session</Text>
              <Text style={styles.metricChange}>+0.5m</Text>
            </View>
          </View>
        </Card>

        <Card title="Traffic Sources" elevated>
          <View style={styles.sourceList}>
            {[
              {name: 'Direct', percentage: 35, color: COLORS.primary},
              {name: 'Organic Search', percentage: 28, color: COLORS.success},
              {name: 'Social Media', percentage: 20, color: COLORS.info},
              {name: 'Referral', percentage: 12, color: COLORS.warning},
              {name: 'Email', percentage: 5, color: COLORS.secondary},
            ].map((source, index) => (
              <View key={index} style={styles.source}>
                <View style={styles.sourceInfo}>
                  <View style={[styles.sourceDot, {backgroundColor: source.color}]} />
                  <Text style={styles.sourceName}>{source.name}</Text>
                </View>
                <View style={styles.sourceBar}>
                  <View
                    style={[
                      styles.sourceProgress,
                      {width: `${source.percentage}%`, backgroundColor: source.color},
                    ]}
                  />
                </View>
                <Text style={styles.sourcePercentage}>{source.percentage}%</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>
      </ScrollView>
    </DashboardLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  header: {
    padding: SPACING.xl,
    backgroundColor: COLORS.surface,
  },
  title: {
    fontSize: SIZES.fontXxl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
  },
  content: {
    padding: SPACING.lg,
  },
  chartContainer: {
    marginTop: SPACING.md,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 250,
    paddingBottom: 30,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barWrapper: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '80%',
  },
  bar: {
    width: '100%',
    borderRadius: SIZES.radiusSm,
    minHeight: 20,
  },
  valueLabel: {
    fontSize: SIZES.fontXs,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  label: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -SPACING.sm,
  },
  metric: {
    width: '48%',
    margin: SPACING.sm,
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMd,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: SIZES.fontXl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  metricLabel: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  metricChange: {
    fontSize: SIZES.fontSm,
    color: COLORS.success,
    fontWeight: '600',
  },
  sourceList: {
    marginTop: SPACING.md,
  },
  source: {
    marginBottom: SPACING.lg,
  },
  sourceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  sourceDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: SPACING.sm,
  },
  sourceName: {
    fontSize: SIZES.fontMd,
    color: COLORS.text,
    fontWeight: '500',
    flex: 1,
  },
  sourcePercentage: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  sourceBar: {
    height: 8,
    backgroundColor: COLORS.divider,
    borderRadius: SIZES.radiusSm,
    overflow: 'hidden',
  },
  sourceProgress: {
    height: '100%',
    borderRadius: SIZES.radiusSm,
  },
});

export default AnalyticsScreen;

