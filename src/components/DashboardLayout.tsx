import React, {useState} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '@constants';
import Sidebar from './Sidebar';
import Header from './Header';
import {isDesktop} from '@utils/responsive';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
  navigation: any;
  currentRoute?: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  title,
  navigation,
  currentRoute,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(isDesktop());

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <View style={styles.container}>
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        navigation={navigation}
        currentRoute={currentRoute}
      />

      {/* Main Content */}
      <View
        style={[
          styles.mainContent,
          isDesktop() && sidebarOpen && styles.mainContentWithSidebar,
        ]}>
        {/* Header */}
        <Header title={title} onMenuPress={toggleSidebar} />

        {/* Content Area */}
        <View style={styles.content}>{children}</View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  mainContent: {
    flex: 1,
  },
  mainContentWithSidebar: {
    marginLeft: 280,
  },
  content: {
    flex: 1,
  },
});

export default DashboardLayout;

