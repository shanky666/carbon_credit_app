import {
    createContext,
    useContext,
    useState,
} from 'react';

const ThemeContext =
  createContext<any>(null);

export function ThemeProvider({
  children,
}: any) {

  const [dark,
    setDark] =
    useState(false);

  const toggleTheme =
    () => {

      setDark(!dark);
    };

  return (

    <ThemeContext.Provider
      value={{
        dark,
        toggleTheme,
      }}
    >

      {children}

    </ThemeContext.Provider>
  );
}

export function useThemeMode() {

  return useContext(
    ThemeContext
  );
}