import axios from 'axios';
const baseURL=import.meta.env.VITE_API_URL||'http://localhost:5000/api';
const api=axios.create({baseURL});
api.interceptors.request.use(c=>{const t=localStorage.getItem('ph_token');if(t)c.headers.Authorization=`Bearer ${t}`;return c;});
// Public endpoints are deliberately called without a stored authentication token.
export const publicApi=axios.create({baseURL});
export default api;
