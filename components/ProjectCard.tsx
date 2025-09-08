
import React, { useState, useEffect, useRef } from 'react';
import type { Project } from '../types';
import { GitHubIcon, ExternalLinkIcon, PencilIcon, TrashIcon } from './Icons';
import { useAuth } from './AuthContext';


interface ProjectCardProps {
  project: Project;
  index: number;
  onEdit: () => void;
  onDelete: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onEdit, onDelete }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { isAdmin } = useAuth();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    
    // Set mouse position for glowing border
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    // 3D tilt effect
    const rotateX = (y / height - 0.5) * -15; // Invert for natural feel
    const rotateY = (x / width - 0.5) * 15;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  const adminButtonClasses = "p-2 rounded-full text-white transition-all duration-300 ease-in-out backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`project-card-container rounded-2xl border border-gray-800 group transition-all duration-700 ease-out will-change-transform overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
      style={{ 
        transitionDelay: `${index * 150}ms`,
        '--mouse-x': '50%',
        '--mouse-y': '50%'
      } as React.CSSProperties}
    >
      <style>{`
        .project-card-container {
          position: relative;
          background: rgba(255, 255, 255, 0.03); /* Subtle bg */
          backdrop-filter: blur(10px);
          transform-style: preserve-3d;
        }
        .project-card-container:hover {
          z-index: 10;
        }
        /* Glowing border effect */
        .project-card-container::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          border-radius: inherit;
          opacity: 0;
          background: radial-gradient(
            400px circle at var(--mouse-x) var(--mouse-y),
            rgba(168, 85, 247, 0.4),
            transparent 80%
          );
          transition: opacity 0.3s ease-out;
          pointer-events: none;
        }
        .project-card-container:hover::before {
          opacity: 1;
        }
      `}</style>

      {isAdmin && (
          <div className="absolute top-4 right-4 z-20 flex gap-3">
              <button
                onClick={onEdit}
                className={`${adminButtonClasses} bg-blue-600/60 hover:bg-blue-600/90 hover:scale-110 focus:ring-blue-500`}
                title="Edit Project"
                aria-label="Edit Project"
              >
                <PencilIcon />
              </button>
              <button
                onClick={onDelete}
                className={`${adminButtonClasses} bg-red-600/60 hover:bg-red-600/90 hover:scale-110 focus:ring-red-500`}
                title="Delete Project"
                aria-label="Delete Project"
              >
                <TrashIcon />
              </button>
          </div>
      )}

      <div className="aspect-video overflow-hidden">
        <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
        <p className="text-gray-400 leading-relaxed mb-6">{project.description}</p>
        
        {project.links && (
          <div className="flex items-center flex-wrap gap-4">
            {project.links.live && (
              <a 
                href={project.links.live} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-300 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <ExternalLinkIcon />
                <span>Live Demo</span>
              </a>
            )}
            {project.links.github && (
              <a 
                href={project.links.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-300 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
