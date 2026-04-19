import API from './api';

const authService = {
  login: async (payload) => {
    const response = await API.post('/auth/login', payload);
    return response.data.data;
  },
  register: async (payload) => {
    const response = await API.post('/auth/register', payload);
    return response.data.data;
  },
};

export default authService;
