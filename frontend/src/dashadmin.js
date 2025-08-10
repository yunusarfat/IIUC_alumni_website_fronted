// // src/api/dashadmin.js
// import axios from 'axios';

// const dashadmin = axios.create({
//   baseURL: "http://192.168.0.196:8000/apiadmin/",
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Request interceptor for admin API
// dashadmin.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('access_token');
//     const isAdmin = localStorage.getItem('is_admin');
    
//     if (token) {
//       // Set Authorization header here instead of in create()
//       config.headers.Authorization = `Bearer ${token}`;
      
//       if (isAdmin === 'true') {
//         config.headers['X-Admin-Request'] = 'true';
//       }
//     } else {
//       console.warn('[DashAdmin] No access token found');
//       // You might want to redirect to login here or handle this case
//     }
    
//     console.log('[DashAdmin] Making admin request to:', config.url);
//     return config;
//   },
//   (error) => {
//     console.error('[DashAdmin] Request interceptor error:', error);
//     return Promise.reject(error);
//   }
// );

// // Response interceptor remains the same
// dashadmin.interceptors.response.use(
//   (response) => {
//     console.log('[DashAdmin] Successful admin response:', response.config.url);
//     return response;
//   },
//   async (error) => {
//     console.error('[DashAdmin] Admin API error:', {
//       url: error.config?.url,
//       status: error.response?.status,
//       data: error.response?.data
//     });

//     if (error.response?.status === 401 || error.response?.status === 403) {
//       console.warn('[DashAdmin] Access denied - redirecting to login');
//       localStorage.removeItem('access_token');
//       localStorage.removeItem('refresh_token');
//       localStorage.removeItem('admin_id');
//       window.location.href = '/login';
//     }

//     return Promise.reject(error);
//   }
// );

// export default dashadmin;



// src/api/dashadmin.js
// src/api/dashadmin.js
import axios from 'axios';

const dashadmin = axios.create({
  baseURL: "http://10.181.231.100:8000/apiadmin",
  headers: {
    'Content-Type': 'application/json'
  }
});

dashadmin.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

dashadmin.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 403) {
      console.error('Admin access denied - clearing tokens');
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/adminlogin';
    }
    return Promise.reject(error);
  }
);

export default dashadmin;