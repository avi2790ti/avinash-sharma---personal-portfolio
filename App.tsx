
import React, { useMemo, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Contact from './components/Contact';
import { AuthProvider, useAuth } from './components/AuthContext';
import AdminBar from './components/AdminBar';
import LoginModal from './components/LoginModal';

const AppContent: React.FC = () => {
  const { isAdmin } = useAuth();
  
  const particles = useMemo(() => {
    const particleCount = 70; // Reduced count for subtlety
    return Array.from({ length: particleCount }).map((_, i) => {
      const style = {
        '--x': `${Math.random() * 100}vw`,
        '--y': `${Math.random() * 200}vh`, // Spread over a larger area
        '--size': `${Math.random() * 1.5 + 0.5}px`, // Smaller particles
        '--duration': `${Math.random() * 20 + 20}s`,
        '--delay': `-${Math.random() * 20}s`,
      };
      return <div key={i} className="particle" style={style as React.CSSProperties}></div>;
    });
  }, []);

  return (
    <div className="bg-[#020412] text-gray-200 min-h-screen relative isolate overflow-x-hidden">
       <style>{`
        @keyframes move-up {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(-200vh);
          }
        }
        .particle {
          position: absolute;
          top: var(--y);
          left: var(--x);
          width: var(--size);
          height: var(--size);
          background-color: white;
          border-radius: 50%;
          opacity: 0.6;
          box-shadow: 0 0 6px white, 0 0 10px #a855f7;
          animation: move-up var(--duration) linear infinite;
          animation-delay: var(--delay);
          will-change: transform;
        }

        @keyframes aurora-animation {
            0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
            50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.2); }
            100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }

        .aurora-bg {
            position: fixed;
            top: 50%;
            left: 50%;
            width: 150vw;
            height: 150vh;
            background: radial-gradient(circle at center, var(--aurora-color-1), transparent 40%),
                        radial-gradient(circle at 70% 30%, var(--aurora-color-2), transparent 40%),
                        radial-gradient(circle at 30% 70%, var(--aurora-color-3), transparent 40%);
            mix-blend-mode: screen;
            filter: blur(80px);
            animation: aurora-animation 40s linear infinite;
            z-index: -20;
            will-change: transform;
        }

        .footer-glow {
          position: absolute;
          bottom: 0;
          left: -50%;
          width: 200%;
          height: 200px;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0) 60%);
          z-index: 0;
          pointer-events: none;
        }
      `}</style>
      
      {/* Dynamic Backgrounds */}
      <div className="aurora-bg" aria-hidden="true"></div>
      <div className="fixed inset-0 -z-10" aria-hidden="true">
        {particles}
      </div>

      <AdminBar />
      <LoginModal />

      <Header />
      <main className={`container mx-auto px-6 md:px-12 relative z-10 ${isAdmin ? 'pt-14' : ''}`}>
        <Hero />
        <About />
        <Work />
        <Contact />
      </main>
      
      <footer className="text-center py-8 text-gray-500 text-sm relative z-10">
         <div className="footer-glow" aria-hidden="true"></div>
        <p>&copy; 2025 Avinash Sharma. All Rights Reserved.</p>
      </footer>
    </div>
  );
};


const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App;