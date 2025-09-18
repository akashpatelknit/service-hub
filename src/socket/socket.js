import { io } from 'socket.io-client';

const API_BASE_URL =
  import.meta.env.VITE_APP_ENVIRONMENT === 'development' ? 'http://localhost:8000' : 'https://ao1.onrender.com';

console.log('BASE USER', API_BASE_URL);

const socket = io(API_BASE_URL, {
  withCredentials: true,
  auth: {
    token: 'ADMIN_AUTH_TOKEN',
  },
});

export default socket;
