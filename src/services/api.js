import axios from 'axios';

const API = axios.create({
  baseURL: 'https://backend-miniprojet-w94p.onrender.com/api',
});

export default API;
