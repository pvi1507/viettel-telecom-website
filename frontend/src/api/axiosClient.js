import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

axiosClient.interceptors.request.use((config) => {
  // Lấy token ưu tiên từ localStorage, nếu không có thì lấy từ sessionStorage
  const token =
    localStorage.getItem("viettel_token") ||
    sessionStorage.getItem("viettel_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosClient.interceptors.response.use(
  (r) => r,
  (err) => {
    if (
      err.response &&
      err.response.status === 401 &&
      (localStorage.getItem("viettel_token") ||
        sessionStorage.getItem("viettel_token"))
    ) {
      // Xóa sạch token ở cả 2 nơi nếu bị lỗi 401 (Hết hạn token)
      localStorage.removeItem("viettel_token");
      localStorage.removeItem("viettel_user");
      sessionStorage.removeItem("viettel_token");
      sessionStorage.removeItem("viettel_user");

      if (!window.location.pathname.includes("/login"))
        window.location.href = "/login";
    }
    return Promise.reject(err);
  },
);

export default axiosClient;
