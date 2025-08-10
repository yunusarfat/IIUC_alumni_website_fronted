import axios from 'axios';

const eventapi = axios.create({
  baseURL: 'http://10.181.231.100:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});


eventapi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


eventapi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('access_token');
      window.location.href = '/adminlogin';
    }
    return Promise.reject(error);
  }
);

const EventAPI = {
  getEvents: () => eventapi.get('/events/admin/events/'),  // GET request
  createEvent: (data) => eventapi.post('/events/admin/create/', data), 
  // POST request (তুমি দরকার হলে)
  getAlumniEvents: () => eventapi.get('/events/alumni/events/'),
};

export default EventAPI;