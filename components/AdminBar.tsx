
import React from 'react';
import { useAuth } from './AuthContext';
import { LogoutIcon } from './Icons';

const AdminBar: React.FC = () => {
  const { isAdmin, logout } = useAuth();

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-14 bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-6 md:px-12 h-full flex justify-between items-center">
        <p className="font-bold tracking-wider">
          <span className="hidden sm:inline">Welcome! </span>
          You are in Admin Mode.
        </p>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-white/10 border border-white/20 rounded-lg transition-all duration-300 hover:bg-white/20 hover:scale-105"
        >
          <LogoutIcon />
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminBar;
