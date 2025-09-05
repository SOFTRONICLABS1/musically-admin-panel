import { DataProvider, GetListParams, GetOneParams, CreateParams, UpdateParams, DeleteParams } from 'react-admin';
import axios, { AxiosResponse } from 'axios';
import { config } from './config';

// Create axios instance with auth interceptor
const api = axios.create({
  baseURL: config.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Log API errors but don't auto-logout - let React Admin handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data, 'URL:', error.config?.url);
    return Promise.reject(error);
  }
);

export const dataProvider: DataProvider = {
  // Get list with pagination and filtering
  getList: async (resource: string, params: GetListParams) => {
    console.log('getList called for resource:', resource, 'with params:', params);
    
    const { page, perPage } = params.pagination || { page: 1, perPage: 10 };
    const { field, order } = params.sort || { field: 'id', order: 'ASC' };
    const query = new URLSearchParams();

    // Pagination
    query.set('page', page.toString());
    query.set('per_page', perPage.toString());

    // Sorting (if supported by your API)
    if (field && order) {
      query.set('sort', `${field}:${order.toLowerCase()}`);
    }

    // Filtering
    Object.entries(params.filter).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        query.set(key, value.toString());
      }
    });

    let url = '';
    switch (resource) {
      case 'users':
        url = `/admin/users?${query}`;  // Admin endpoint for users
        break;
      case 'content':
        url = `/admin/content?${query}`;  // Admin endpoint for content
        break;
      case 'admins':
        url = `/admin/list?${query}`;
        break;
      default:
        url = `/${resource}?${query}`;
    }

    console.log('Making getList request to URL:', url);
    const response: AxiosResponse = await api.get(url);
    
    // Handle different response formats
    let data, total;
    if (response.data.contents) {
      // Content endpoint format
      data = response.data.contents;
      total = response.data.total;
    } else if (response.data.users) {
      // Users endpoint format  
      data = response.data.users;
      total = response.data.total;
    } else if (response.data.admins) {
      // Admins endpoint format
      data = response.data.admins;
      total = response.data.total;
    } else {
      // Fallback
      data = Array.isArray(response.data) ? response.data : [response.data];
      total = data.length;
    }

    return {
      data,
      total,
    };
  },

  // Get single record
  getOne: async (resource: string, params: GetOneParams) => {
    let url = '';
    switch (resource) {
      case 'users':
        url = `/admin/users/${params.id}`;  // Use admin endpoint for users
        break;
      case 'content':
        url = `/admin/content/${params.id}`;  // Use admin endpoint for content
        break;
      case 'admins':
        url = `/admin/${params.id}`;
        break;
      default:
        url = `/${resource}/${params.id}`;
    }

    const response: AxiosResponse = await api.get(url);
    return { data: response.data };
  },

  // Create new record
  create: async (resource: string, params: CreateParams) => {
    let url = '';
    switch (resource) {
      case 'admins':
        url = '/admin/create';
        break;
      case 'content':
        url = '/content';
        break;
      default:
        url = `/${resource}`;
    }

    const response: AxiosResponse = await api.post(url, params.data);
    return { data: response.data };
  },

  // Update record
  update: async (resource: string, params: UpdateParams) => {
    let url = '';
    switch (resource) {
      case 'users':
        url = `/admin/users/${params.id}`;  // Use admin endpoint for users
        break;
      case 'content':
        url = `/admin/content/${params.id}`;  // Use admin endpoint for content
        break;
      case 'admins':
        url = `/admin/${params.id}`;
        break;
      default:
        url = `/${resource}/${params.id}`;
    }

    const response: AxiosResponse = await api.put(url, params.data);
    return { data: response.data };
  },

  // Delete record
  delete: async (resource: string, params: DeleteParams) => {
    let url = '';
    switch (resource) {
      case 'users':
        url = `/admin/users/${params.id}`;  // Use admin endpoint for users
        break;
      case 'content':
        url = `/admin/content/${params.id}`;  // Use admin endpoint for content
        break;
      case 'admins':
        url = `/admin/${params.id}`;
        break;
      default:
        url = `/${resource}/${params.id}`;
    }

    const response: AxiosResponse = await api.delete(url);
    return { data: response.data };
  },

  // Get many records by IDs
  getMany: async (resource: string, params: { ids: any[] }) => {
    const promises = params.ids.map(id =>
      dataProvider.getOne(resource, { id })
    );
    const results = await Promise.all(promises);
    return { data: results.map(result => result.data) };
  },

  // Get many reference (for relationships)
  getManyReference: async (resource: string, params: any) => {
    // Implementation depends on your specific relationship endpoints
    const query = new URLSearchParams();
    query.set('page', params.pagination.page.toString());
    query.set('per_page', params.pagination.perPage.toString());
    query.set(params.target, params.id.toString());

    const response: AxiosResponse = await api.get(`/${resource}?${query}`);
    return {
      data: response.data.data || response.data,
      total: response.data.total || response.data.length,
    };
  },

  // Update many records
  updateMany: async (resource: string, params: any) => {
    const promises = params.ids.map((id: any) =>
      dataProvider.update(resource, { id, data: params.data, previousData: { id } })
    );
    const results = await Promise.all(promises);
    return { data: results.map((result) => result.data.id) };
  },

  // Delete many records  
  deleteMany: async (resource: string, params: any) => {
    const promises = params.ids.map((id: any) =>
      dataProvider.delete(resource, { id, previousData: { id } })
    );
    await Promise.all(promises);
    return { data: params.ids };
  },
};