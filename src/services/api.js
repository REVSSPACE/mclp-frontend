import axios from 'axios';
import { Capacitor } from '@capacitor/core';

// Smart API URL - Production ready
const getApiUrl = () => {
    const platform = Capacitor.getPlatform();
    
    console.log('📱 Platform detected:', platform);
    
    if (platform === 'android' || platform === 'ios') {
        // Mobile app - ALWAYS use production backend
        return 'https://mclp-backend.onrender.com/api';
    } else {
        // Web browser - use environment variable or localhost
        return import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    }
};

const API_URL = getApiUrl();

console.log('🌐 API URL:', API_URL);

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 30000 // Increased for production
});

// Storage helper
const storage = {
    getItem: (key) => {
        try {
            return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
        } catch (e) {
            console.error('Storage getItem error:', e);
            return null;
        }
    },
    setItem: (key, value) => {
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(key, value);
            }
        } catch (e) {
            console.error('Storage setItem error:', e);
        }
    },
    removeItem: (key) => {
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.removeItem(key);
            }
        } catch (e) {
            console.error('Storage removeItem error:', e);
        }
    }
};

// Add auth token to requests
api.interceptors.request.use(
    (config) => {
        const token = storage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            storage.removeItem('token');
            storage.removeItem('user');
            if (typeof window !== 'undefined' && window.location) {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;