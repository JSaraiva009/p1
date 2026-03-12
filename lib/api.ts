const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

interface FetchOptions extends RequestInit {
  token?: string;
}

async function fetchAPI<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { token, ...fetchOptions } = options;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
}

// Auth
export const auth = {
  login: (email: string, password: string) =>
    fetchAPI<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  
  getMe: (token: string) =>
    fetchAPI<any>('/auth/me', { token }),
    
  changePassword: (token: string, currentPassword: string, newPassword: string) =>
    fetchAPI<{ message: string }>('/auth/password', {
      method: 'PUT',
      token,
      body: JSON.stringify({ currentPassword, newPassword }),
    }),
};

// Leads
export const leads = {
  create: (data: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    service?: string;
    message?: string;
    source?: string;
  }) =>
    fetchAPI<{ success: boolean; id: number }>('/leads', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getAll: (token: string, params?: { status?: string; page?: number; search?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.set('status', params.status);
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.search) searchParams.set('search', params.search);
    return fetchAPI<{ data: any[]; pagination: any }>(`/leads?${searchParams}`, { token });
  },

  getOne: (token: string, id: number) =>
    fetchAPI<any>(`/leads/${id}`, { token }),

  update: (token: string, id: number, data: { status?: string; notes?: string; lead_score?: number }) =>
    fetchAPI<{ success: boolean }>(`/leads/${id}`, {
      method: 'PUT',
      token,
      body: JSON.stringify(data),
    }),

  delete: (token: string, id: number) =>
    fetchAPI<{ success: boolean }>(`/leads/${id}`, { method: 'DELETE', token }),

  getStats: (token: string) =>
    fetchAPI<any>('/leads/stats/overview', { token }),
};

// Newsletter
export const newsletter = {
  subscribe: (email: string, name?: string, source?: string) =>
    fetchAPI<{ success: boolean }>('/newsletter/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email, name, source }),
    }),

  unsubscribe: (email: string) =>
    fetchAPI<{ success: boolean }>('/newsletter/unsubscribe', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  getSubscribers: (token: string, params?: { status?: string; page?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.set('status', params.status);
    if (params?.page) searchParams.set('page', params.page.toString());
    return fetchAPI<{ data: any[]; pagination: any }>(`/newsletter/subscribers?${searchParams}`, { token });
  },

  getStats: (token: string) =>
    fetchAPI<any>('/newsletter/stats', { token }),
};

// Contact
export const contact = {
  send: (data: {
    name: string;
    email: string;
    phone?: string;
    subject?: string;
    message: string;
  }) =>
    fetchAPI<{ success: boolean; id: number }>('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getAll: (token: string, params?: { status?: string; page?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.set('status', params.status);
    if (params?.page) searchParams.set('page', params.page.toString());
    return fetchAPI<{ data: any[]; pagination: any }>(`/contact?${searchParams}`, { token });
  },

  updateStatus: (token: string, id: number, status: string) =>
    fetchAPI<{ success: boolean }>(`/contact/${id}`, {
      method: 'PUT',
      token,
      body: JSON.stringify({ status }),
    }),
};

// Blog
export const blog = {
  getPosts: (params?: { category?: string; page?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.set('category', params.category);
    if (params?.page) searchParams.set('page', params.page.toString());
    return fetchAPI<{ data: any[]; pagination: any }>(`/blog?${searchParams}`);
  },

  getPost: (slug: string) =>
    fetchAPI<any>(`/blog/post/${slug}`),

  getCategories: () =>
    fetchAPI<any[]>('/blog/categories'),

  // Admin
  getAllAdmin: (token: string, params?: { status?: string; page?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.status) searchParams.set('status', params.status);
    if (params?.page) searchParams.set('page', params.page.toString());
    return fetchAPI<{ data: any[]; pagination: any }>(`/blog/admin/all?${searchParams}`, { token });
  },

  create: (token: string, data: any) =>
    fetchAPI<{ success: boolean; id: number }>('/blog', {
      method: 'POST',
      token,
      body: JSON.stringify(data),
    }),

  update: (token: string, id: number, data: any) =>
    fetchAPI<{ success: boolean }>(`/blog/${id}`, {
      method: 'PUT',
      token,
      body: JSON.stringify(data),
    }),

  delete: (token: string, id: number) =>
    fetchAPI<{ success: boolean }>(`/blog/${id}`, { method: 'DELETE', token }),
};

// Portfolio
export const portfolio = {
  getProjects: (params?: { category?: string; featured?: boolean }) => {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.set('category', params.category);
    if (params?.featured) searchParams.set('featured', 'true');
    return fetchAPI<any[]>(`/portfolio?${searchParams}`);
  },

  getProject: (slug: string) =>
    fetchAPI<any>(`/portfolio/project/${slug}`),

  getCategories: () =>
    fetchAPI<any[]>('/portfolio/categories'),
};

// Stats
export const stats = {
  getDashboard: (token: string) =>
    fetchAPI<any>('/stats/dashboard', { token }),

  getAnalytics: (token: string, period?: number) =>
    fetchAPI<any>(`/stats/analytics?period=${period || 30}`, { token }),
};

// Analytics (public tracking)
export const analytics = {
  trackPageView: (data: {
    page_url: string;
    page_title: string;
    referrer?: string;
    session_id?: string;
  }) =>
    fetchAPI<{ success: boolean }>('/analytics/pageview', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  trackEvent: (data: {
    event_name: string;
    event_data?: any;
    session_id?: string;
  }) =>
    fetchAPI<{ success: boolean }>('/analytics/event', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

export default {
  auth,
  leads,
  newsletter,
  contact,
  blog,
  portfolio,
  stats,
  analytics,
};
