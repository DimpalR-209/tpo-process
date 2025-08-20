import axios from "axios";
import { toast } from "react-toastify";
const BASE_URL = import.meta.env.VITE_APP_API_ENDPOINT
const axiosInstance = axios.create({
  // baseURL: "http://localhost:5173/",
  baseURL: BASE_URL ?? "http://192.168.71.120:8181",
  // timeout: 10000,
});

//  Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  }, 
  (error) => {
    toast.error("Request error!");
    return Promise.reject(error);
  }
);

//  Response interceptor 
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";
    // toast.error(`API Error: ${msg}`);
    return Promise.reject(error);
  }
);

export default axiosInstance;
