import ApiService from './api.service';
import {DashboardStats, ChartData} from '@types';

/**
 * Dashboard API endpoints
 */
class DashboardService {
  /**
   * Get dashboard statistics
   */
  async getDashboardStats(): Promise<DashboardStats> {
    try {
      const response = await ApiService.get<DashboardStats>('/dashboard/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      // Return mock data for demo purposes
      return {
        totalUsers: 12548,
        activeUsers: 8932,
        revenue: 98450,
        growth: 12.5,
      };
    }
  }

  /**
   * Get chart data
   */
  async getChartData(): Promise<ChartData[]> {
    try {
      const response = await ApiService.get<ChartData[]>('/dashboard/chart-data');
      return response.data;
    } catch (error) {
      console.error('Error fetching chart data:', error);
      // Return mock data for demo purposes
      return [
        {label: 'Jan', value: 4000},
        {label: 'Feb', value: 3000},
        {label: 'Mar', value: 5000},
        {label: 'Apr', value: 4500},
        {label: 'May', value: 6000},
        {label: 'Jun', value: 5500},
      ];
    }
  }

  /**
   * Get recent activities
   */
  async getRecentActivities(): Promise<any[]> {
    try {
      const response = await ApiService.get<any[]>('/dashboard/activities');
      return response.data;
    } catch (error) {
      console.error('Error fetching activities:', error);
      // Return mock data for demo purposes
      return [
        {
          id: '1',
          title: 'New user registered',
          description: 'John Doe joined the platform',
          timestamp: new Date().toISOString(),
          type: 'user',
        },
        {
          id: '2',
          title: 'Payment received',
          description: 'Payment of $500 from client ABC',
          timestamp: new Date().toISOString(),
          type: 'payment',
        },
        {
          id: '3',
          title: 'Report generated',
          description: 'Monthly analytics report is ready',
          timestamp: new Date().toISOString(),
          type: 'report',
        },
      ];
    }
  }
}

export default new DashboardService();

