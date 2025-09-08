
import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { CloseIcon } from './Icons';

const LoginModal: React.FC = () => {
  const { isLoginModalOpen, hideLoginModal, login } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(password);
    if (!success) {
      setError('Incorrect password. Please try again.');
      setPassword('');
    } else {
      setError('');
      setPassword('');
    }
  };

  const handleClose = () => {
    setError('');
    setPassword('');
    hideLoginModal();
  };

  if (!isLoginModalOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-title"
    >
      <div 
        className="relative w-full max-w-sm p-8 mx-4 bg-gray-900/50 border border-gray-700 rounded-2xl shadow-2xl shadow-black/50 backdrop-blur-xl"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={handleClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <CloseIcon />
        </button>
        <h2 id="login-title" className="text-2xl font-bold text-white mb-6 text-center">Admin Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                 <label htmlFor="password-input" className="sr-only">Password</label>
                 <input
                    id="password-input"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Password"
                    required
                    className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-gray-500 text-center"
                 />
            </div>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <div className="pt-2">
                 <button
                    type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50"
                 >
                    Login
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
