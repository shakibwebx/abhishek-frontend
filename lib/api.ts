import { Project, ContactForm, ApiResponse } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Projects API
export const projectsApi = {
  getAll: async (): Promise<Project[]> => {
    const response = await fetch(`${API_URL}/projects`);
    const data: ApiResponse<Project[]> = await response.json();
    if (!data.success) throw new Error(data.message || 'Failed to fetch projects');
    return data.data || [];
  },

  getFeatured: async (): Promise<Project[]> => {
    const response = await fetch(`${API_URL}/projects/featured`);
    const data: ApiResponse<Project[]> = await response.json();
    if (!data.success) throw new Error(data.message || 'Failed to fetch featured projects');
    return data.data || [];
  },

  getById: async (id: string): Promise<Project> => {
    const response = await fetch(`${API_URL}/projects/${id}`);
    const data: ApiResponse<Project> = await response.json();
    if (!data.success) throw new Error(data.message || 'Failed to fetch project');
    return data.data!;
  },

  create: async (project: Omit<Project, '_id' | 'createdAt'>): Promise<Project> => {
    const response = await fetch(`${API_URL}/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(project),
    });
    const data: ApiResponse<Project> = await response.json();
    if (!data.success) throw new Error(data.message || 'Failed to create project');
    return data.data!;
  },

  update: async (id: string, project: Partial<Project>): Promise<Project> => {
    const response = await fetch(`${API_URL}/projects/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(project),
    });
    const data: ApiResponse<Project> = await response.json();
    if (!data.success) throw new Error(data.message || 'Failed to update project');
    return data.data!;
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_URL}/projects/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const data: ApiResponse<any> = await response.json();
    if (!data.success) throw new Error(data.message || 'Failed to delete project');
  },
};

// Contact API
export const contactApi = {
  send: async (formData: ContactForm): Promise<void> => {
    const response = await fetch(`${API_URL}/contacts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data: ApiResponse<any> = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'Failed to send message');
    }
  },
};

// Auth API
export const authApi = {
  login: async (username: string, password: string): Promise<void> => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'Login failed');
    }
  },

  logout: async (): Promise<void> => {
    const response = await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'Logout failed');
    }
  },

  verifyAuth: async (): Promise<boolean> => {
    try {
      const response = await fetch(`${API_URL}/auth/verify`, {
        credentials: 'include',
      });

      const data = await response.json();
      return data.success;
    } catch {
      return false;
    }
  },
};
