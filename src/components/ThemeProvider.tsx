"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  ready: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const STORAGE_KEY = "shivanandh-theme";

const ThemeContext = createContext<
  ThemeContextType | undefined
>(undefined);

function getThemeSnapshot(): Theme {
  try {
    const savedTheme =
      window.localStorage.getItem(STORAGE_KEY);

    return savedTheme === "dark" ||
      savedTheme === "light"
      ? savedTheme
      : "light";
  } catch {
    return "light";
  }
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;

  root.setAttribute("data-theme", theme);

  root.classList.toggle(
    "light",
    theme === "light"
  );

  root.classList.toggle(
    "dark",
    theme === "dark"
  );
}

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [theme, setThemeState] =
    useState<Theme>("light");

  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;

      const initialTheme = getThemeSnapshot();

      setThemeState(initialTheme);
      setReady(true);
    });

    const handleThemeChange = (
      event: StorageEvent
    ) => {
      if (
        event.key !== STORAGE_KEY &&
        event.key !== null
      ) {
        return;
      }

      if (
        event.newValue === "dark" ||
        event.newValue === "light"
      ) {
        setThemeState(event.newValue);
      } else {
        setThemeState("light");
      }
    };

    window.addEventListener(
      "storage",
      handleThemeChange
    );

    return () => {
      cancelled = true;

      window.removeEventListener(
        "storage",
        handleThemeChange
      );
    };
  }, []);

  useEffect(() => {
    if (ready) {
      applyTheme(theme);
    }
  }, [theme, ready]);

  const setTheme = (newTheme: Theme) => {
    if (!ready) return;

    setThemeState(newTheme);

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        newTheme
      );
    } catch {
      // Theme switching continues even when
      // persistent browser storage is blocked.
    }
  };

  const toggleTheme = () => {
    if (!ready) return;

    setTheme(
      theme === "dark" ? "light" : "dark"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        ready,
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used within a ThemeProvider"
    );
  }

  return context;
}
