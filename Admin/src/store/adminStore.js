import { create } from "zustand";

const storedAdmin = localStorage.getItem("mf_admin");
const storedToken = localStorage.getItem("mf_admin_token");

const useAdminStore = create((set) => ({
  admin: storedAdmin ? JSON.parse(storedAdmin) : null,
  token: storedToken || null,
  isAuthenticated: Boolean(storedToken),

  setAdmin: (admin, token) => {
    localStorage.setItem("mf_admin", JSON.stringify(admin));
    localStorage.setItem("mf_admin_token", token);
    set({ admin, token, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem("mf_admin");
    localStorage.removeItem("mf_admin_token");
    set({ admin: null, token: null, isAuthenticated: false });
  },
}));

export default useAdminStore;
