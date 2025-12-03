// src/services/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  // Or use proxy if configured in package.json
});

// Request interceptor to add auth token
API.interceptors.request.use((req) => {
  if (localStorage.getItem('profile')) {
    req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem('profile')).token}`;
  }
  return req;
});

// Areas API
export const fetchAreas = () => API.get('/areas');
export const searchAreas = (query) => API.get(`/areas/search?q=${query}`);

// Delivery Persons API
export const fetchDeliveryPersonsByArea = (areaId) => API.get(`/delivery-persons/area/${areaId}`);
export const searchDeliveryPersons = (areaId, query) => API.get(`/delivery-persons/search/${areaId}?q=${query}`);

// User/Auth API
export const login = (formData) => API.post('/users/login', formData);
export const register = (formData) => API.post('/users/register', formData);

// Favorites API
export const addToFavorites = (personId) => API.post('/favorites', { personId });
export const getFavorites = () => API.get('/favorites');
export const removeFromFavorites = (personId) => API.delete(`/favorites/${personId}`);

export default API;