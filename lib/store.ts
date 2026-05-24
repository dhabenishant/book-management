import { create } from "zustand";
import { AuthState, User } from "@/types";

export const useAuthStore = create<AuthState>((set) => {
  if (typeof window !== "undefined") {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (savedToken && savedUser) {
      try {
        const user = JSON.parse(savedUser);
        return {
          user,
          token: savedToken,
          isLoading: false,
          setUser: (user) => {
            set({ user });
            if (user) {
              localStorage.setItem("user", JSON.stringify(user));
            } else {
              localStorage.removeItem("user");
            }
          },
          setToken: (token) => {
            set({ token });
            if (token) {
              localStorage.setItem("token", token);
            } else {
              localStorage.removeItem("token");
            }
          },
          setLoading: (isLoading) => set({ isLoading }),
          logout: () => {
            set({ user: null, token: null });
            localStorage.removeItem("token");
            localStorage.removeItem("user");
          },
        };
      } catch {
        // Fall through to default state
      }
    }
  }

  return {
    user: null,
    token: null,
    isLoading: false,
    setUser: (user) => {
      set({ user });
      if (typeof window !== "undefined") {
        if (user) {
          localStorage.setItem("user", JSON.stringify(user));
        } else {
          localStorage.removeItem("user");
        }
      }
    },
    setToken: (token) => {
      set({ token });
      if (typeof window !== "undefined") {
        if (token) {
          localStorage.setItem("token", token);
        } else {
          localStorage.removeItem("token");
        }
      }
    },
    setLoading: (isLoading) => set({ isLoading }),
    logout: () => {
      set({ user: null, token: null });
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    },
  };
});
