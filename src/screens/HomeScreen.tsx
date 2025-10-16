import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {COLORS, SIZES, SPACING} from '@constants';
import {Card, Button, DashboardLayout} from '@components';
import {getGridColumns} from '@utils/responsive';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
  const gridColumns = getGridColumns();

  return (
    <DashboardLayout title="Home" navigation={navigation} currentRoute="Home">
      <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to Dashboard App</Text>
        <Text style={styles.subtitle}>
          Multi-platform dashboard built with React Native
        </Text>
      </View>

      <View style={styles.content}>
        <Card title="Getting Started" elevated>
          <Text style={styles.description}>
            This is a multi-platform React Native dashboard application that supports:
          </Text>
          <View style={styles.list}>
            <Text style={styles.listItem}>• Android</Text>
            <Text style={styles.listItem}>• iOS</Text>
            <Text style={styles.listItem}>• Windows</Text>
            <Text style={styles.listItem}>• macOS</Text>
            <Text style={styles.listItem}>• Web</Text>
          </View>
        </Card>

        <Card title="Features" elevated>
          <View style={styles.features}>
            <View style={styles.feature}>
              <Text style={styles.featureTitle}>📊 Dashboard</Text>
              <Text style={styles.featureDesc}>
                View real-time statistics and analytics
              </Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureTitle}>📈 Analytics</Text>
              <Text style={styles.featureDesc}>
                Comprehensive data visualization
              </Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureTitle}>⚙️ Settings</Text>
              <Text style={styles.featureDesc}>
                Customize your experience
              </Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureTitle}>🔌 API Ready</Text>
              <Text style={styles.featureDesc}>
                Built-in API integration support
              </Text>
            </View>
          </View>
        </Card>

        <Card title="Quick Actions" elevated>
          <View style={styles.actions}>
            <Button title="View Dashboard" variant="primary" fullWidth />
            <Button title="View Analytics" variant="secondary" fullWidth />
            <Button title="Settings" variant="outline" fullWidth />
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
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
  },
  content: {
    padding: SPACING.lg,
  },
  description: {
    fontSize: SIZES.fontMd,
    color: COLORS.text,
    marginBottom: SPACING.md,
    lineHeight: 24,
  },
  list: {
    marginLeft: SPACING.md,
  },
  listItem: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -SPACING.sm,
  },
  feature: {
    width: '48%',
    margin: SPACING.sm,
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMd,
  },
  featureTitle: {
    fontSize: SIZES.fontLg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  featureDesc: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  actions: {
    gap: SPACING.md,
  },
});

export default HomeScreen;

