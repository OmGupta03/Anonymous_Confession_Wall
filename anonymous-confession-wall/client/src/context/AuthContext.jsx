import { createContext, useContext, useEffect } from "react";
import useAuthStore from "../store/useAuthStore";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { user, loading, loadUser, logout } = useAuthStore();

  useEffect(() => {
    loadUser().catch(() => {}); // prevent crash
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
