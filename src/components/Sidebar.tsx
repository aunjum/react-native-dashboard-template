import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import {COLORS, SIZES, SPACING} from '@constants';
import {isDesktop} from '@utils/responsive';

interface MenuItem {
  id: string;
  title: string;
  icon: string;
  route: string;
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navigation: any;
  currentRoute?: string;
}

const menuItems: MenuItem[] = [
  {id: 'home', title: 'Home', icon: '🏠', route: 'Home'},
  {id: 'dashboard', title: 'Dashboard', icon: '📊', route: 'Dashboard'},
  {id: 'analytics', title: 'Analytics', icon: '📈', route: 'Analytics'},
  {id: 'profile', title: 'Profile', icon: '👤', route: 'Profile'},
  {id: 'settings', title: 'Settings', icon: '⚙️', route: 'Settings'},
];

const Sidebar: React.FC<SidebarProps> = ({isOpen, onClose, navigation, currentRoute}) => {
  const handleMenuPress = (route: string) => {
    navigation.navigate(route);
    if (!isDesktop()) {
      onClose();
    }
  };

  if (!isOpen && !isDesktop()) {
    return null;
  }

  return (
    <>
      {/* Overlay for mobile */}
      {!isDesktop() && isOpen && (
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose} />
      )}

      {/* Sidebar */}
      <View style={[styles.sidebar, isOpen && styles.sidebarOpen]}>
        <ScrollView>
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <View style={styles.logoIcon}>
              <Text style={styles.logoText}>📊</Text>
            </View>
            <Text style={styles.appName}>Dashboard</Text>
            <Text style={styles.appSubtitle}>Management System</Text>
          </View>

          {/* Navigation Menu */}
          <View style={styles.menuSection}>
            <Text style={styles.menuTitle}>MAIN MENU</Text>
            {menuItems.map(item => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  currentRoute === item.route && styles.menuItemActive,
                ]}
                onPress={() => handleMenuPress(item.route)}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text
                  style={[
                    styles.menuText,
                    currentRoute === item.route && styles.menuTextActive,
                  ]}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* User Section */}
          <View style={styles.userSection}>
            <View style={styles.userAvatar}>
              <Text style={styles.userAvatarText}>JD</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>John Doe</Text>
              <Text style={styles.userEmail}>john@example.com</Text>
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={() => {}}>
            <Text style={styles.logoutIcon}>🚪</Text>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 998,
  },
  sidebar: {
    position: 'absolute',
    left: -280,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: COLORS.background,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
    zIndex: 999,
    shadowColor: '#000',
    shadowOffset: {width: 2, height: 0},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  sidebarOpen: {
    left: 0,
  },
  logoSection: {
    padding: SPACING.xl,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: 'center',
  },
  logoIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  logoText: {
    fontSize: 30,
  },
  appName: {
    fontSize: SIZES.fontLg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  appSubtitle: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
  },
  menuSection: {
    padding: SPACING.lg,
  },
  menuTitle: {
    fontSize: SIZES.fontXs,
    fontWeight: '700',
    color: COLORS.textLight,
    marginBottom: SPACING.md,
    letterSpacing: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: SIZES.radiusMd,
    marginBottom: SPACING.xs,
  },
  menuItemActive: {
    backgroundColor: COLORS.accent,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: SPACING.md,
  },
  menuText: {
    fontSize: SIZES.fontMd,
    color: COLORS.text,
    fontWeight: '500',
  },
  menuTextActive: {
    color: COLORS.background,
    fontWeight: '700',
  },
  userSection: {
    flexDirection: 'row',
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginTop: 'auto',
    alignItems: 'center',
  },
  userAvatar: {
    width: 45,
    height: 45,
    borderRadius: 8,
    backgroundColor: COLORS.muted,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  userAvatarText: {
    fontSize: SIZES.fontMd,
    fontWeight: '700',
    color: COLORS.text,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: SIZES.fontMd,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs / 2,
  },
  userEmail: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.md,
    borderRadius: SIZES.radiusMd,
    backgroundColor: COLORS.muted,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  logoutIcon: {
    fontSize: 20,
    marginRight: SPACING.md,
  },
  logoutText: {
    fontSize: SIZES.fontMd,
    color: COLORS.text,
    fontWeight: '600',
  },
});

export default Sidebar;

