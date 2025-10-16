export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  revenue: number;
  growth: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export interface ChartData {
  label: string;
  value: number;
  color?: string;
}

export interface NavigationParams {
  Home: undefined;
  Dashboard: undefined;
  Analytics: undefined;
  Settings: undefined;
  Profile: undefined;
}

