import { create } from "zustand";

// RATIONALE: Using Zustand to manage the global theme state instead of React Context to prevent unnecessary re-renders in deep child components.
export type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>((set) => {
  // Sync the theme with DOM immediately on store initialization
  // Dark is the default first impression (it matches the pre-JS CSS, so no flash); a saved choice always wins.
  const readSaved = (): Theme | null => {
    try {
      const v = localStorage.getItem("selected-theme");
      return v === "light" || v === "dark" ? v : null;
    } catch {
      return null;
    }
  };
  const initialTheme: Theme = readSaved() ?? "dark";

  const applyTheme = (theme: Theme) => {
    const root = window.document.documentElement;
    if (theme === "light") {
      root.classList.add("light-theme");
      root.classList.remove("dark");
    } else {
      root.classList.remove("light-theme");
      root.classList.add("dark");
    }
    try {
      localStorage.setItem("selected-theme", theme);
    } catch {
      /* storage unavailable */
    }
  };

  applyTheme(initialTheme);

  return {
    theme: initialTheme,
    toggleTheme: () =>
      set((state) => {
        const nextTheme = state.theme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        return { theme: nextTheme };
      }),
    setTheme: (theme) => {
      applyTheme(theme);
      set({ theme });
    },
  };
});
