import React, {useState} from 'react';
import {View, Text, StyleSheet, ScrollView, Switch, Platform} from 'react-native';
import {COLORS, SIZES, SPACING} from '@constants';
import {Card, Button, DashboardLayout} from '@components';

interface SettingsScreenProps {
  navigation: any;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({navigation}) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSync, setAutoSync] = useState(true);

  return (
    <DashboardLayout title="Settings" navigation={navigation} currentRoute="Settings">
      <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Manage your preferences</Text>
      </View>

      <View style={styles.content}>
        <Card title="General Settings" elevated>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Push Notifications</Text>
              <Text style={styles.settingDescription}>
                Receive notifications about updates
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{false: COLORS.border, true: COLORS.primary}}
              thumbColor={COLORS.background}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Dark Mode</Text>
              <Text style={styles.settingDescription}>Use dark theme</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{false: COLORS.border, true: COLORS.primary}}
              thumbColor={COLORS.background}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>Auto Sync</Text>
              <Text style={styles.settingDescription}>
                Automatically sync data in background
              </Text>
            </View>
            <Switch
              value={autoSync}
              onValueChange={setAutoSync}
              trackColor={{false: COLORS.border, true: COLORS.primary}}
              thumbColor={COLORS.background}
            />
          </View>
        </Card>

        <Card title="Platform Information" elevated>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Platform:</Text>
            <Text style={styles.infoValue}>{Platform.OS}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Version:</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Build:</Text>
            <Text style={styles.infoValue}>100</Text>
          </View>
        </Card>

        <Card title="About" elevated>
          <Text style={styles.aboutText}>
            This is a multi-platform dashboard application built with React Native. It
            supports Android, iOS, Windows, macOS, and Web platforms.
          </Text>
          <View style={styles.buttonGroup}>
            <Button title="Privacy Policy" variant="outline" fullWidth />
            <Button title="Terms of Service" variant="outline" fullWidth />
            <Button title="Support" variant="outline" fullWidth />
          </View>
        </Card>

        <View style={styles.dangerZone}>
          <Card elevated>
            <Text style={styles.dangerTitle}>Danger Zone</Text>
            <Button title="Clear Cache" variant="outline" fullWidth />
            <Button title="Reset Settings" variant="outline" fullWidth />
          </Card>
        </View>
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
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  settingInfo: {
    flex: 1,
    marginRight: SPACING.md,
  },
  settingLabel: {
    fontSize: SIZES.fontMd,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  settingDescription: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  infoLabel: {
    fontSize: SIZES.fontMd,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: SIZES.fontMd,
    color: COLORS.text,
    fontWeight: '600',
  },
  aboutText: {
    fontSize: SIZES.fontMd,
    color: COLORS.text,
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },
  buttonGroup: {
    gap: SPACING.md,
  },
  dangerZone: {
    marginTop: SPACING.xl,
  },
  dangerTitle: {
    fontSize: SIZES.fontLg,
    fontWeight: '700',
    color: COLORS.error,
    marginBottom: SPACING.md,
  },
});

export default SettingsScreen;

