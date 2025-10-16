// Protected routes (require authentication)
export const PROTECTED_ROUTES = [
  '/admin/conversion',
  '/admin/user',
];

// Restricted routes (redirect if already logged in)
export const RESTRICTED_ROUTES = [
  '/login',
];

// Default redirect routes
export const DEFAULT_REDIRECT = {
  AUTHENTICATED: '/admin/conversion',
  UNAUTHENTICATED: '/login',
};

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  TIMEOUT: 30000,
};

// Token/Cookie names
export const AUTH_TOKEN_KEY = 'qbo2xero';