const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('quantumfleet_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg = data.detail || (typeof data === 'string' ? data : 'An unexpected error occurred');
    throw new Error(errorMsg);
  }

  return data;
}

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  register: (userData) => request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  getMe: () => request('/auth/me', {
    method: 'GET',
  }),

  // Master Data
  getPorts: (search = '') => {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    return request(`/ports${query}`, { method: 'GET' });
  },

  getVessels: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/vessels${query ? `?${query}` : ''}`, { method: 'GET' });
  },

  // Machine Learning & Prediction
  predictFuel: (payload) => request('/predict-fuel', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),

  getModelMetrics: () => request('/model-metrics', {
    method: 'GET',
  }),

  // Emission & Carbon Tax Engine
  calculateEmission: (payload) => request('/calculate-emission', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),

  calculateTax: (payload) => request('/calculate-tax', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),

  // Quantum-Inspired Route Optimization
  getRecommendations: (payload) => request('/recommend', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),

  // Dashboard & AI Insights
  getDashboard: () => request('/get-dashboard', {
    method: 'GET',
  }),

  getAIInsights: () => request('/ai-insights', {
    method: 'GET',
  }),

  getOptimizerBenchmarks: () => request('/benchmark-optimizers', {
    method: 'GET',
  }),
};
