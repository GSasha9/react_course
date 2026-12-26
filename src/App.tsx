import { useEffect, useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import router from './app/router';
import { ThemeContext, type ThemeContextType } from './context/ThemeContext/ThemeContext';

export function App() {
  const [theme, setTheme] = useState<ThemeContextType>('light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <RouterProvider router={router} />
    </ThemeContext.Provider>
  );
}
