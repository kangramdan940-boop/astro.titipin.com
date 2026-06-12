// src/scripts/api.ts — Centralized API service for Titipin frontend

export const API_BASE = 'https://api.titipin.com/api';

function getToken(): string | null {
  return localStorage.getItem('titipin-token');
}

async function request(endpoint: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });

  if (res.status === 401) {
    localStorage.removeItem('titipin-token');
    localStorage.removeItem('titipin-user');
    window.location.href = '/login';
    throw new Error('Unauthorized');
  }

  return res;
}

export const api = {
  // Auth
  login: (identifier: string, pin: string) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ identifier, pin }) }),

  register: (data: { name: string; phone: string; email: string; pin: string }) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),

  logout: () => request('/auth/logout', { method: 'POST' }),

  // Products
  getProducts: (params?: string) => request(`/products${params ? '?' + params : ''}`),
  getProduct: (slug: string) => request(`/products/${slug}`),

  // Categories
  getCategories: () => request('/categories'),

  // Events
  getEvents: () => request('/events'),
  getEvent: (slug: string) => request(`/events/${slug}`),

  // Cart
  getCart: () => request('/cart'),
  addToCart: (productId: number, quantity = 1, notes = '') =>
    request('/cart', { method: 'POST', body: JSON.stringify({ product_id: productId, quantity, notes }) }),
  updateCart: (id: number, quantity: number) =>
    request(`/cart/${id}`, { method: 'PUT', body: JSON.stringify({ quantity }) }),
  removeFromCart: (id: number) => request(`/cart/${id}`, { method: 'DELETE' }),

  // Orders
  getOrders: (status?: string) => request(`/orders${status ? '?status=' + status : ''}`),
  getOrder: (id: number) => request(`/orders/${id}`),
  createOrder: (addressId?: number, notes?: string) =>
    request('/orders', { method: 'POST', body: JSON.stringify({ address_id: addressId, notes }) }),

  // User
  getProfile: () => request('/user/profile'),
  updateProfile: (data: { name?: string; email?: string }) =>
    request('/user/profile', { method: 'PUT', body: JSON.stringify(data) }),
  getAddresses: () => request('/user/addresses'),
  addAddress: (data: any) => request('/user/addresses', { method: 'POST', body: JSON.stringify(data) }),
};

// Helper: check if logged in
export function isLoggedIn(): boolean {
  return !!localStorage.getItem('titipin-token');
}

export function getUser() {
  const u = localStorage.getItem('titipin-user');
  return u ? JSON.parse(u) : null;
}
