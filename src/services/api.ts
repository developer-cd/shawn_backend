const API_BASE_URL = 'http://localhost:4000/api';

// Get token from localStorage
const getToken = (): string | null => {
  return localStorage.getItem('access_token');
};

// API request helper
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const token = getToken();
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await apiRequest<{
      message: string;
      user: any;
      tokens: { access: string; refresh: string };
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    // Save token
    if (response.tokens?.access) {
      localStorage.setItem('access_token', response.tokens.access);
    }
    
    return response;
  },
  
  register: async (email: string, password: string, name: string) => {
    const response = await apiRequest<{
      message: string;
      user: any;
      tokens: { access: string; refresh: string };
    }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
    
    // Save token
    if (response.tokens?.access) {
      localStorage.setItem('access_token', response.tokens.access);
    }
    
    return response;
  },
  
  logout: () => {
    localStorage.removeItem('access_token');
  },
};

// Dashboard API
export const dashboardAPI = {
  getStats: async () => {
    return apiRequest<{
      success: boolean;
      data: {
        totalUsers: { value: number; change: string; trend: string };
        activeUsers: { value: number; change: string; trend: string };
        totalEvents: { value: number; change: string; trend: string };
        messagesToday: { value: number; change: string; trend: string };
      };
    }>('/dashboard/stats');
  },
  
  getTopMessagingActivity: async () => {
    return apiRequest<{
      success: boolean;
      data: Array<{
        event: string;
        messages: number;
        users: number;
      }>;
    }>('/dashboard/top-messaging');
  },
  
  getRecentActivity: async () => {
    return apiRequest<{
      success: boolean;
      data: Array<{
        action: string;
        user: string;
        time: string;
      }>;
    }>('/dashboard/recent-activity');
  },
};

// Users API
export const usersAPI = {
  list: async (page = 1, limit = 50) => {
    return apiRequest<{
      success: boolean;
      data: Array<{
        id: string;
        name: string;
        email: string;
        roles?: string[];
        isActive?: boolean;
        createdAt?: string;
        lastLoginAt?: string;
      }>;
      pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
    }>(`/users/list?page=${page}&limit=${limit}`);
  },
};

// Events API
export const eventsAPI = {
  list: async () => {
    return apiRequest<{
      success: boolean;
      data: Array<{
        id: string;
        name: string;
        date: string;
        location: string;
        status: 'upcoming' | 'ongoing' | 'completed';
        attendees: number;
        messages: number;
        category: string;
      }>;
    }>('/events/list');
  },
};

// Messages API
export const messagesAPI = {
  list: async () => {
    return apiRequest<{
      success: boolean;
      data: Array<{
        id: string;
        user: string;
        email: string;
        event: string;
        message: string;
        timestamp: string;
        flagged: boolean;
      }>;
    }>('/messages/list');
  },
};

// Profile / Settings API
export const settingsAPI = {
  getMe: async () => {
    return apiRequest<{
      success: boolean;
      data: { id: string; name: string; email: string; roles?: string[] };
    }>('/users/me');
  },
  updateMe: async (payload: { name: string; email: string }) => {
    return apiRequest<{
      success: boolean;
      data: { id: string; name: string; email: string; roles?: string[] };
    }>('/users/me', {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },
  changePassword: async (payload: { currentPassword: string; newPassword: string }) => {
    return apiRequest<{ success: boolean; message: string }>('/users/change-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  getPreferences: async () => {
    return apiRequest<{
      success: boolean;
      data: { emailNotifications: boolean; contentAlerts: boolean; twoFactorAuth: boolean };
    }>('/users/preferences');
  },
  updatePreferences: async (payload: { emailNotifications: boolean; contentAlerts: boolean; twoFactorAuth: boolean }) => {
    return apiRequest<{
      success: boolean;
      data: { emailNotifications: boolean; contentAlerts: boolean; twoFactorAuth: boolean };
    }>('/users/preferences', {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },
};

// Analytics API
export const analyticsAPI = {
  get: async () => {
    return apiRequest<{
      success: boolean;
      data: {
        metrics: {
          avgDailyUsers: number;
          eventsThisMonth: number;
          messagesToday: number;
          activeSessions: number;
          dauChange: string;
          eventsChange: string;
          messagesChange: string;
          sessionsChange: string;
        };
        dailyActiveUsers: Array<{ date: string; users: number }>;
        eventCreationFrequency: Array<{ month: string; events: number }>;
        messageActivityTrends: Array<{ date: string; messages: number; users: number }>;
        topCategories: Array<{ category: string; events: number; color?: string }>;
      };
    }>('/analytics');
  },
};




