import axios from 'axios';

// Flask backend URL
const API_BASE_URL = 'http://54.226.215.22:5000';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Calculate pricing endpoint
export const calculatePricing = async (data) => {
  try {
    const response = await api.post('/connect_input_tool', data);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export default api;