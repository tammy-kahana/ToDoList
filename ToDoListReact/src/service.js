import axios from 'axios';

axios.defaults.baseURL = process.env.REACT_APP_API_URL;
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axios.interceptors.response.use(
  response => response,
  error => {
    console.error('API error:', error.response?.status, error.message);
    if (error.response?.status === 401 && localStorage.getItem('token')) {
      localStorage.removeItem('token');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

async function authenticate(path, username, password) {
  const result = await axios.post(path, { username, password });
  localStorage.setItem('token', result.data.token);
}

export default {
  getTasks: async () => {
    const result = await axios.get('/items')    
    return result.data;
  },

  addTask: async(name)=>{
    const result = await axios.post('/items', { name, isComplete: false });
    return result.data;
  },

  setCompleted: async(id, isComplete)=>{
    const result = await axios.put(`/items/${id}`, { isComplete });
    return result.data;
  },

  deleteTask:async(id)=>{
    await axios.delete(`/items/${id}`);
  },

  login: (username, password) => authenticate('/login', username, password),
  
  register: (username, password) => authenticate('/register', username, password),
  
  logout: () => localStorage.removeItem('token'),
  
  isLoggedIn: () => !!localStorage.getItem('token')

};
