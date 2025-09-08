
import React, { createContext, useState, useContext, ReactNode } from 'react';

interface AuthContextType {
  isAdmin: boolean;
  isLoginModalOpen: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  showLoginModal: () => void;
  hideLoginModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const login = (password: string): boolean => {
    // In a real app, this would be a proper auth flow.
    // For this portfolio, a simple hardcoded password is fine.
    if (password === 'avinash279') {
      setIsAdmin(true);
      setIsLoginModalOpen(false); // Close modal on success
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
  };
  
  const showLoginModal = () => setIsLoginModalOpen(true);
  const hideLoginModal = () => setIsLoginModalOpen(false);


  return (
    <AuthContext.Provider value={{ isAdmin, isLoginModalOpen, login, logout, showLoginModal, hideLoginModal }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};