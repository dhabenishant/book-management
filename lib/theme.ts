import { create } from "zustand";

interface ThemeStore {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (isDark: boolean) => void;
}

export const useThemeStore = create<ThemeStore>((set) => {
  // Initialize from localStorage if available
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) {
      const isDarkMode = JSON.parse(saved);
      const htmlElement = document.documentElement;
      if (isDarkMode) {
        htmlElement.classList.add("dark");
      } else {
        htmlElement.classList.remove("dark");
      }
      return {
        isDarkMode,
        toggleDarkMode: () => {
          set((state) => {
            const newValue = !state.isDarkMode;
            localStorage.setItem("darkMode", JSON.stringify(newValue));
            const htmlElement = document.documentElement;
            if (newValue) {
              htmlElement.classList.add("dark");
            } else {
              htmlElement.classList.remove("dark");
            }
            return { isDarkMode: newValue };
          });
        },
        setDarkMode: (isDark: boolean) => {
          localStorage.setItem("darkMode", JSON.stringify(isDark));
          const htmlElement = document.documentElement;
          if (isDark) {
            htmlElement.classList.add("dark");
          } else {
            htmlElement.classList.remove("dark");
          }
          set({ isDarkMode: isDark });
        },
      };
    }
  }

  return {
    isDarkMode: false,
    toggleDarkMode: () => {
      set((state) => {
        const newValue = !state.isDarkMode;
        if (typeof window !== "undefined") {
          localStorage.setItem("darkMode", JSON.stringify(newValue));
          const htmlElement = document.documentElement;
          if (newValue) {
            htmlElement.classList.add("dark");
          } else {
            htmlElement.classList.remove("dark");
          }
        }
        return { isDarkMode: newValue };
      });
    },
    setDarkMode: (isDark: boolean) => {
      if (typeof window !== "undefined") {
        localStorage.setItem("darkMode", JSON.stringify(isDark));
        const htmlElement = document.documentElement;
        if (isDark) {
          htmlElement.classList.add("dark");
        } else {
          htmlElement.classList.remove("dark");
        }
      }
      set({ isDarkMode: isDark });
    },
  };
});
