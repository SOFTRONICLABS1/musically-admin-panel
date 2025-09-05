import { AuthProvider } from 'react-admin';
import axios from 'axios';
import { config } from './config';

export const authProvider: AuthProvider = {
  // Admin login
  login: async (params: any) => {
    const email = params.email || params.username;
    const password = params.password;
    
    if (!email || !password) {
      return Promise.reject(new Error('Email and password are required'));
    }
    
    try {
      const response = await axios.post(`${config.API_BASE_URL}/admin/login`, {
        email,
        password
      });

      const { access_token, admin } = response.data;
      
      // Store token and admin info
      localStorage.setItem('admin_token', access_token);
      localStorage.setItem('admin_user', JSON.stringify(admin));
      
      return Promise.resolve();
    } catch (error: any) {
      return Promise.reject(
        new Error(error.response?.data?.detail || 'Login failed')
      );
    }
  },

  // Logout
  logout: async () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    return Promise.resolve();
  },

  // Check auth status
  checkAuth: async () => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      return Promise.reject();
    }

    try {
      // Verify token by calling /admin/me
      await axios.get(`${config.API_BASE_URL}/admin/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return Promise.resolve();
    } catch {
      // Token is invalid, remove it
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      return Promise.reject();
    }
  },

  // Check error for auth issues
  checkError: async (error) => {
    const status = error.status;
    // Only logout on token validation errors, not on permission errors
    if (status === 401 && error.message?.includes('validate credentials')) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      return Promise.reject();
    }
    // For other errors (including 403 permission errors), stay logged in
    return Promise.resolve();
  },

  // Get admin identity
  getIdentity: async () => {
    const adminUser = localStorage.getItem('admin_user');
    if (!adminUser) {
      return Promise.reject();
    }

    const admin = JSON.parse(adminUser);
    return Promise.resolve({
      id: admin.id,
      fullName: admin.username,
      avatar: undefined, // Add avatar support later if needed
    });
  },

  // Get permissions
  getPermissions: async () => {
    const adminUser = localStorage.getItem('admin_user');
    if (!adminUser) {
      return Promise.reject();
    }

    const admin = JSON.parse(adminUser);
    return Promise.resolve({
      role: admin.role,
      permissions: admin.permissions || [],
    });
  },
};