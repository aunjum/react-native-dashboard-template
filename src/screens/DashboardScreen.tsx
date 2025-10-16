import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView, RefreshControl} from 'react-native';
import {COLORS, SIZES, SPACING} from '@constants';
import {StatCard, Card, Loading, ErrorMessage, DashboardLayout} from '@components';
import {getGridColumns} from '@utils/responsive';
import DashboardService from '@services/dashboard.service';
import {DashboardStats} from '@types';

interface DashboardScreenProps {
  navigation: any;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({navigation}) => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<any[]>([]);

  const gridColumns = getGridColumns();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setError(null);
      const [statsData, activitiesData] = await Promise.all([
        DashboardService.getDashboardStats(),
        DashboardService.getRecentActivities(),
      ]);
      setStats(statsData);
      setActivities(activitiesData);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadDashboardData();
  };

  if (loading) {
    return (
      <DashboardLayout title="Dashboard" navigation={navigation} currentRoute="Dashboard">
        <Loading fullScreen />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Dashboard" navigation={navigation} currentRoute="Dashboard">
      <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Overview of your application</Text>
      </View>

      {error && <ErrorMessage message={error} />}

      {stats && (
        <>
          <View style={[styles.statsGrid, {flexWrap: gridColumns > 2 ? 'wrap' : 'nowrap'}]}>
            <View style={styles.statItem}>
              <StatCard
                title="Total Users"
                value={stats.totalUsers}
                valueType="number"
                trend={12.5}
                subtitle="vs last month"
              />
            </View>
            <View style={styles.statItem}>
              <StatCard
                title="Active Users"
                value={stats.activeUsers}
                valueType="number"
                trend={8.2}
                subtitle="vs last month"
              />
            </View>
            <View style={styles.statItem}>
              <StatCard
                title="Revenue"
                value={stats.revenue}
                valueType="currency"
                trend={stats.growth}
                subtitle="vs last month"
              />
            </View>
            <View style={styles.statItem}>
              <StatCard
                title="Growth"
                value={stats.growth}
                valueType="percentage"
                trend={stats.growth}
                subtitle="vs last month"
              />
            </View>
          </View>

          <Card title="Recent Activities" elevated>
            {activities.length > 0 ? (
              activities.map((activity) => (
                <View key={activity.id} style={styles.activity}>
                  <View style={styles.activityDot} />
                  <View style={styles.activityContent}>
                    <Text style={styles.activityTitle}>{activity.title}</Text>
                    <Text style={styles.activityDescription}>{activity.description}</Text>
                    <Text style={styles.activityTime}>
                      {new Date(activity.timestamp).toLocaleString()}
                    </Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.noData}>No recent activities</Text>
            )}
          </Card>
        </>
      )}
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
  statsGrid: {
    flexDirection: 'row',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  statItem: {
    flex: 1,
    minWidth: 200,
  },
  activity: {
    flexDirection: 'row',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginTop: 6,
    marginRight: SPACING.md,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: SIZES.fontMd,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  activityDescription: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  activityTime: {
    fontSize: SIZES.fontXs,
    color: COLORS.textLight,
  },
  noData: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingVertical: SPACING.xl,
  },
});

export default DashboardScreen;

