import axios from 'axios';

// Every teammate's React code imports THIS file to talk to the backend.
// Nobody should write raw fetch()/axios calls elsewhere - keeps things consistent.
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Automatically attach the JWT token (if we have one) to every request.
// This runs before every single request made through `api`.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
