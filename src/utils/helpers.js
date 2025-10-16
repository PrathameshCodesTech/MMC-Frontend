import { AUTH_TOKEN_KEY } from './constants';

// Get token from localStorage
export const getAuthToken = () => {
  return localStorage.getItem(AUTH_TOKEN_KEY);
};

// Set token in localStorage
export const setAuthToken = (token) => {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
};

// Remove token from localStorage
export const removeAuthToken = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = getAuthToken();
  return !!token;
};

// Check if route is protected
export const isProtectedRoute = (pathname, protectedRoutes) => {
  return protectedRoutes.some(route => pathname.startsWith(route));
};

// Check if route is restricted (login page when already authenticated)
export const isRestrictedRoute = (pathname, restrictedRoutes) => {
  return restrictedRoutes.some(route => pathname.startsWith(route));
};