
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Artisan } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';

interface AppContextType {
  artisans: Artisan[];
  addArtisan: (artisan: Artisan) => void;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [artisans, setArtisans] = useLocalStorage<Artisan[]>('artisans', []);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('isAuthenticated') === 'true';
  });

  const addArtisan = (artisan: Artisan) => {
    setArtisans(prevArtisans => [...prevArtisans, artisan]);
  };
  
  const login = () => {
    sessionStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  const logout = () => {
    sessionStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  return (
    <AppContext.Provider value={{ artisans, addArtisan, isAuthenticated, login, logout }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
