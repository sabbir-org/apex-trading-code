import { create } from "zustand";

type State = {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  loadTheme: () => void;
};

export const useThemeStore = create<State>((set) => ({
  theme: "light",
  setTheme: (theme) => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
    set({ theme });
  },

  loadTheme: () => {
    const saved = localStorage.getItem("theme");

    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    set({ theme: saved === "dark" ? "dark" : "light" });
  }
}));
