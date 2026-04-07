import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: '/api',
});

// ─── Request interceptor: attach JWT token ────────────────────
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('nh_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response interceptor ─────────────────────────────────────
// ONLY redirect to /login on 401 if:
// 1. User was previously logged in (token exists)
// 2. It's not a public endpoint (register, login, auth/me, groups)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const url    = error.config?.url || '';
    const status = error.response?.status;

    // List of URLs that should NEVER trigger auto-redirect
    const publicUrls = [
      '/auth/login',
      '/auth/register',
      '/auth/me',
      '/groups',        // called from register page before login
    ];

    const isPublic = publicUrls.some(u => url.includes(u));
    const hasToken = Boolean(localStorage.getItem('nh_token'));

    // Only redirect if: 401 error + not a public URL + user had a token
    if (status === 401 && !isPublic && hasToken) {
      localStorage.removeItem('nh_token');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;