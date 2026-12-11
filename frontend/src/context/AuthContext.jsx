import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { authApi } from "../api/authApi";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Khởi tạo user/token từ cả localStorage hoặc sessionStorage
  const [user, setUser] = useState(() => {
    try {
      const saved =
        localStorage.getItem("viettel_user") ||
        sessionStorage.getItem("viettel_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(
    () =>
      localStorage.getItem("viettel_token") ||
      sessionStorage.getItem("viettel_token"),
  );

  const [loading, setLoading] = useState(
    Boolean(
      localStorage.getItem("viettel_token") ||
      sessionStorage.getItem("viettel_token"),
    ),
  );

  useEffect(() => {
    let active = true;
    if (token) {
      authApi
        .me()
        .then(({ data }) => {
          if (active) {
            setUser(data.user);
            // Cập nhật lại thông tin user vào đúng nơi đã lưu
            if (localStorage.getItem("viettel_token")) {
              localStorage.setItem("viettel_user", JSON.stringify(data.user));
            } else {
              sessionStorage.setItem("viettel_user", JSON.stringify(data.user));
            }
          }
        })
        .catch(() => {
          if (active) {
            setUser(null);
            setToken(null);
            localStorage.removeItem("viettel_token");
            localStorage.removeItem("viettel_user");
            sessionStorage.removeItem("viettel_token");
            sessionStorage.removeItem("viettel_user");
          }
        })
        .finally(() => active && setLoading(false));
    } else {
      setLoading(false);
    }
    return () => {
      active = false;
    };
  }, [token]); // Thêm token vào dependency array để chạy lại khi token thay đổi

  // Cập nhật hàm login để nhận cờ remember
  const login = useCallback(async (credentials, remember = false) => {
    const { data } = await authApi.login(credentials);
    setUser(data.user);
    setToken(data.token);

    if (remember) {
      // Nếu tích ghi nhớ -> lưu vào localStorage
      localStorage.setItem("viettel_token", data.token);
      localStorage.setItem("viettel_user", JSON.stringify(data.user));
      sessionStorage.removeItem("viettel_token");
      sessionStorage.removeItem("viettel_user");
    } else {
      // Nếu không tích -> lưu vào sessionStorage (mất khi đóng tab)
      sessionStorage.setItem("viettel_token", data.token);
      sessionStorage.setItem("viettel_user", JSON.stringify(data.user));
      localStorage.removeItem("viettel_token");
      localStorage.removeItem("viettel_user");
    }
    return data.user;
  }, []);

  const register = useCallback(async (payload) => {
    const { data } = await authApi.register(payload);
    setUser(data.user);
    setToken(data.token);
    // Đăng ký xong mặc định ghi nhớ luôn
    localStorage.setItem("viettel_token", data.token);
    localStorage.setItem("viettel_user", JSON.stringify(data.user));
    return data.user;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("viettel_token");
    localStorage.removeItem("viettel_user");
    sessionStorage.removeItem("viettel_token");
    sessionStorage.removeItem("viettel_user");
  }, []);

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout }),
    [user, token, loading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
