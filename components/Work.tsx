
import React, { useState, useEffect } from 'react';
import Section from './Section';
import ProjectCard from './ProjectCard';
import type { Project } from '../types';
import { useAuth } from './AuthContext';
import AddProjectModal from './AddProjectModal';
import ConfirmDeleteModal from './ConfirmDeleteModal';
import { PlusIcon, CheckCircleIcon } from './Icons';

const initialProjects: Project[] = [
  {
    id: '1',
    title: 'CodeCanvas Tool',
    description: 'A real-time collaborative code editor built for seamless pair programming and live coding sessions.',
    imageUrl: 'https://placehold.co/600x400/020412/e11d48/png?text=CodeCanvas',
    links: {
      live: 'https://codecanvastool.vercel.app/'
    }
  },
  {
    id: '2',
    title: 'Personal Assistant Project',
    description: 'Developed a virtual assistant with automation features to simplify daily tasks.',
    imageUrl: 'https://placehold.co/600x400/020412/ec4899/png?text=AI+Assistant',
    links: {
      github: 'https://github.com'
    }
  },
  {
    id: '3',
    title: 'Video Editing Portfolio',
    description: 'Edited professional videos for business promotions with sound design and creative effects.',
    imageUrl: 'https://placehold.co/600x400/020412/8b5cf6/png?text=Video+Portfolio',
    links: {
      live: 'https://example.com'
    }
  },
  {
    id: '4',
    title: 'Frontend Design Showcase',
    description: 'Designed modern responsive UI templates using React and CSS for practice and freelance work.',
    imageUrl: 'https://placehold.co/600x400/020412/3b82f6/png?text=UI+Showcase',
    links: {
      github: 'https://github.com',
      live: 'https://example.com'
    }
  }
];

const Work: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);
  const { isAdmin } = useAuth();
  
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [toast, setToast] = useState({ show: false, message: '' });

  useEffect(() => {
    try {
      const storedProjects = localStorage.getItem('projects');
      if (storedProjects) {
        setProjects(JSON.parse(storedProjects));
      } else {
        setProjects(initialProjects);
        localStorage.setItem('projects', JSON.stringify(initialProjects));
      }
    } catch (error) {
      console.error("Failed to parse projects from localStorage", error);
      setProjects(initialProjects);
    }
  }, []);
  
  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3500);
  };

  const saveProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    localStorage.setItem('projects', JSON.stringify(newProjects));
  };

  const handleAddProject = () => {
    setProjectToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setProjectToEdit(project);
    setIsModalOpen(true);
  };

  const handleDeleteProject = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
        setProjectToDelete(project);
    }
  };

  const handleConfirmDelete = () => {
    if (!projectToDelete) return;
    const updatedProjects = projects.filter(p => p.id !== projectToDelete.id);
    saveProjects(updatedProjects);
    showToast('Project deleted successfully.');
    setProjectToDelete(null);
  };


  const handleSaveProject = (project: Omit<Project, 'id'> & { id?: string }) => {
    let updatedProjects;
    if (project.id) {
      updatedProjects = projects.map(p => (p.id === project.id ? { ...p, ...project } : p));
    } else {
      const newProject = { ...project, id: new Date().toISOString() };
      updatedProjects = [...projects, newProject];
    }
    saveProjects(updatedProjects);
    setIsModalOpen(false);
    showToast(project.id ? 'Project updated successfully!' : 'Project added successfully!');
  };

  return (
    <Section id="projects" title="My Projects">
      <style>{`
        @keyframes toast-in-out {
          0% { transform: translateY(2rem); opacity: 0; }
          20% { transform: translateY(0); opacity: 1; }
          80% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(2rem); opacity: 0; }
        }
        .toast-animate {
          animation: toast-in-out 3.5s ease-in-out forwards;
        }
      `}</style>
      
      {isAdmin && (
        <div className="mb-12 p-4 bg-white/5 border border-purple-500/30 rounded-lg text-center transition-all duration-500 ease-in-out">
          <h3 className="text-lg font-semibold text-white mb-2">Admin Controls</h3>
          <p className="text-gray-400 mb-4 text-sm">You can now add, edit, or delete projects directly on this page.</p>
          <button
            onClick={handleAddProject}
            className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-white bg-white/10 border border-gray-700 rounded-lg transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
          >
            <PlusIcon />
            Add New Project
          </button>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onEdit={() => handleEditProject(project)}
            onDelete={() => handleDeleteProject(project.id)}
          />
        ))}
      </div>
      <AddProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProject}
        projectToEdit={projectToEdit}
      />
      <ConfirmDeleteModal
        isOpen={!!projectToDelete}
        onClose={() => setProjectToDelete(null)}
        onConfirm={handleConfirmDelete}
        projectTitle={projectToDelete?.title}
      />
       {toast.show && (
        <div
          role="alert"
          className="toast-animate fixed bottom-8 right-8 z-[101] flex items-center gap-3 bg-gray-800 border border-green-500/50 text-white px-5 py-3 rounded-lg shadow-2xl shadow-black/50"
        >
          <CheckCircleIcon className="h-6 w-6 text-green-500" />
          <span>{toast.message}</span>
        </div>
      )}
    </Section>
  );
};

export default Work;