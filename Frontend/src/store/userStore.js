import { create } from 'zustand';

const storedUser = localStorage.getItem('mf_user');
const storedToken = localStorage.getItem('mf_user_token');

const useUserStore = create((set) => ({
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken || null,
  isAuthenticated: Boolean(storedToken),
  
  setUser: (user, token) => {
    localStorage.setItem('mf_user', JSON.stringify(user));
    localStorage.setItem('mf_user_token', token);
    set({ user, token, isAuthenticated: true });
  },
  
  logout: () => {
    localStorage.removeItem('mf_user');
    localStorage.removeItem('mf_user_token');
    set({ user: null, token: null, isAuthenticated: false });
  },
  
  updateUser: (userData) => set((state) => ({
    user: { ...state.user, ...userData },
  })),
}));

export default useUserStore;
