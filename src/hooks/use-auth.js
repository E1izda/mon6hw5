import { create } from 'zustand';

export const useAuth = create((set) => ({
    isAuth: false,
    user: null,
    setAuth: (bool) => set({ isAuth: bool }),
    setUser: (user) => set({ user: user }),
    clear: () => set({ isAuth: false, user: null }),
}))