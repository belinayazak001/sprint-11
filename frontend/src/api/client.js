import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Sunucuya ulaşılamadı.';
    }
    const status = error.response.status;
    if (status === 401) {
      return 'Giriş yapmalısınız.';
    }
    if (status === 403) {
      return 'Bu etkinlik size ait değil.';
    }
    if (status === 404) {
      return 'Kayıt bulunamadı.';
    }
    if (error.response.data?.message) {
      return error.response.data.message;
    }
  }
  return 'Beklenmeyen bir hata oluştu.';
}

export default client;