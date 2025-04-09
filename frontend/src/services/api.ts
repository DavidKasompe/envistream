import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

const BASE_URL = 'http://127.0.0.1:8000/api';


interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, 
});


api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      
      console.error('Response error:', {
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers,
      });

      
      if (error.response.status === 401) {
        
        localStorage.removeItem('token');
        
        console.log('Unauthorized access. Please log in.');
      }
    } else if (error.request) {
      
      console.error('Request error:', error.request);
    } else {
      
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);
