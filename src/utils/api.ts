import axios from "axios";

const APP_ID = import.meta.env.VITE_APP_ID;

const apiClient = axios.create({
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    "X-App-Id": APP_ID,
  },
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error("API request error:", error);
    if (error.response?.data?.status === 999) {
      throw new Error(error.response.data.msg);
    }
    return Promise.reject(error);
  }
);

const api = {
  getDynamicQrCode: () => apiClient.get(`/api/miaoda/qrcode/next`),
};

export default api;
