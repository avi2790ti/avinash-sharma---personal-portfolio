
import React, { useState, useEffect } from 'react';
import type { Project } from '../types';
import { CloseIcon } from './Icons';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: Omit<Project, 'id'> & { id?: string }) => void;
  projectToEdit: Project | null;
}

const AddProjectModal: React.FC<AddProjectModalProps> = ({ isOpen, onClose, onSave, projectToEdit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    links: { github: '', live: '' },
  });

  useEffect(() => {
    if (projectToEdit) {
      setFormData({
        title: projectToEdit.title,
        description: projectToEdit.description,
        imageUrl: projectToEdit.imageUrl,
        links: {
          github: projectToEdit.links?.github || '',
          live: projectToEdit.links?.live || '',
        },
      });
    } else {
      setFormData({
        title: '',
        description: '',
        imageUrl: '',
        links: { github: '', live: '' },
      });
    }
  }, [projectToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'github' || name === 'live') {
      setFormData(prev => ({
        ...prev,
        links: { ...prev.links, [name]: value },
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: projectToEdit?.id });
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg p-8 mx-4 bg-gray-900/50 border border-gray-700 rounded-2xl shadow-2xl shadow-black/50 backdrop-blur-xl"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <CloseIcon />
        </button>
        <h2 className="text-2xl font-bold text-white mb-6">{projectToEdit ? 'Edit Project' : 'Add New Project'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
            <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Project Title"
                required
                className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-gray-500"
            />
            <textarea
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                required
                className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-gray-500"
            />
            <input
                type="text"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                placeholder="Image URL"
                required
                className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-gray-500"
            />
            <input
                type="text"
                name="live"
                value={formData.links.live}
                onChange={handleChange}
                placeholder="Live Demo URL (Optional)"
                className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-gray-500"
            />
            <input
                type="text"
                name="github"
                value={formData.links.github}
                onChange={handleChange}
                placeholder="GitHub URL (Optional)"
                className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-gray-500"
            />
            <div className="pt-4 flex justify-end gap-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2 font-semibold text-gray-300 bg-white/10 border border-gray-700 rounded-lg transition-all duration-300 hover:bg-white/20"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="px-6 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50"
                >
                    Save Project
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default AddProjectModal;
