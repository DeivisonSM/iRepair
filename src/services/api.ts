import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://trainee.fidelis.workers.dev/api',
  withCredentials: false,
  headers: {
    'Authorization': 'Bearer 06c2b2cc-bc91-41f4-b9ab-1737f2542a10',
    'Content-Type': 'application/json',
  },
});