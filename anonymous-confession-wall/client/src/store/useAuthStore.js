// client/src/store/authStore.js
import { create } from "zustand";
import { getMe, logoutApi } from "../api/authApi";

const useAuthStore = create((set) => ({
  user: null,
  isLoggedIn: false,
  loading: true,

  checkAuth: async () => {
    try {
      const res = await getMe();
      set({ user: res.data.data, isLoggedIn: true, loading: false });
    } catch {
      set({ user: null, isLoggedIn: false, loading: false });
    }
  },

  logout: async () => {
    await logoutApi();
    set({ user: null, isLoggedIn: false });
  },
}));

export default useAuthStore;