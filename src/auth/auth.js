
const API_URL = import.meta.env.VITE_API_URL 

export const authLogin = {
  google: () => {
    window.location.href = `${API_URL}/auth/login`;
  },

  github: () => {
    window.location.href = `${API_URL}/auth/github/login`;
  },

  notion: () => {
    window.location.href = `${API_URL}/auth/notion/login`;
  },
};



export default API_URL;
