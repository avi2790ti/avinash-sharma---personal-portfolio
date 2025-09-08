import React, { useState, useEffect } from 'react';
import { PaperAirplaneIcon } from './Icons';

const roles = ['Frontend Developer', 'Creative Designer', 'Video Editor'];

const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[roleIndex];
      const updatedText = isDeleting
        ? currentRole.substring(0, text.length - 1)
        : currentRole.substring(0, text.length + 1);

      setText(updatedText);

      if (!isDeleting && updatedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && updatedText === '') {
        setIsDeleting(false);
        setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
      }
    };

    const typingTimeout = setTimeout(handleTyping, isDeleting ? 75 : 150);
    return () => clearTimeout(typingTimeout);
  }, [text, isDeleting, roleIndex]);
  
  const handleViewWorkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };


  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative py-20">
      <style>{`
        @keyframes blink {
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }

        @keyframes rotate-sphere {
          0% { transform: rotate3d(0.5, 1, 0.2, 0deg); }
          100% { transform: rotate3d(0.5, 1, 0.2, 360deg); }
        }
        @keyframes rotate-sphere-inner {
          0% { transform: rotate3d(1, 0.8, 0.3, 0deg); }
          100% { transform: rotate3d(1, 0.8, 0.3, -360deg); }
        }
        
        .sphere-container {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: clamp(250px, 50vw, 500px);
          height: clamp(250px, 50vw, 500px);
          perspective: 1000px;
          z-index: 0;
        }

        .sphere {
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          animation: rotate-sphere 30s linear infinite;
        }
        .sphere.inner {
          animation: rotate-sphere-inner 25s linear infinite;
        }

        .ring {
          position: absolute;
          top: 0; left: 0;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 1px solid;
          opacity: 0.5;
        }

        .dot {
          position: absolute;
          width: 8px; height: 8px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 0 10px white;
        }
      `}</style>
      
      {/* 3D Cosmic Sphere */}
      <div className="sphere-container opacity-30 md:opacity-40" aria-hidden="true">
        <div className="sphere">
          <div className="sphere inner">
            <div className="ring" style={{ borderColor: '#ec4899', transform: 'rotateY(70deg) rotateX(20deg)' }}></div>
            <div className="ring" style={{ borderColor: '#8b5cf6', transform: 'rotateX(80deg) rotateY(10deg)' }}></div>
            <div className="ring" style={{ borderColor: '#3b82f6', transform: 'rotateX(30deg) rotateY(160deg)' }}></div>
             <div className="dot" style={{ top: '10%', left: '20%', background: '#ec4899' }}></div>
             <div className="dot" style={{ top: '80%', left: '90%', background: '#8b5cf6' }}></div>
             <div className="dot" style={{ top: '30%', left: '85%', background: '#3b82f6' }}></div>
             <div className="dot" style={{ top: '60%', left: '10%' }}></div>
          </div>
        </div>
      </div>

      <div className="text-center relative z-10">
        <h2 className="text-sm md:text-base tracking-[0.3em] text-gray-400 uppercase mb-4 h-6">
          <span>{text}</span>
          <span className="animate-blink text-gray-500">|</span>
        </h2>
        <h1 className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-normal"
            style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.5), 0 0 30px rgba(168, 85, 247, 0.6), 0 0 50px rgba(59, 130, 246, 0.5)' }}>
          AVINASH SHARMA
        </h1>
        <p className="mt-6 text-lg md:text-xl text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 font-semibold tracking-wider"
           style={{ textShadow: '0 0 15px rgba(236, 72, 153, 0.4)' }}>
          Crafting Digital Experiences
        </p>
        <div className="mt-10">
           <a 
              href="#projects"
              onClick={handleViewWorkClick}
              className="inline-flex items-center gap-2 px-8 py-4 font-semibold text-white bg-white/5 border border-gray-700 rounded-lg transition-all duration-300 hover:bg-white/10 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
            >
              View My Work
              <PaperAirplaneIcon />
            </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;