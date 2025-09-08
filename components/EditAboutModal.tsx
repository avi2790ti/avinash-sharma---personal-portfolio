
import React, { useState, useEffect } from 'react';
import type { AboutData, TimelineItem } from '../types';
import { CloseIcon, PlusIcon, TrashIcon } from './Icons';

interface EditAboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: AboutData) => void;
  currentData: AboutData;
}

const EditAboutModal: React.FC<EditAboutModalProps> = ({ isOpen, onClose, onSave, currentData }) => {
  const [formData, setFormData] = useState<AboutData>(currentData);

  useEffect(() => {
    if (isOpen) {
      setFormData(currentData);
    }
  }, [isOpen, currentData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleTimelineChange = (id: string, field: 'year' | 'event', value: string) => {
      setFormData(prev => ({
          ...prev,
          timeline: prev.timeline.map(item => item.id === id ? {...item, [field]: value} : item)
      }))
  };
  
  const addTimelineItem = () => {
      setFormData(prev => ({
          ...prev,
          timeline: [...prev.timeline, { id: new Date().toISOString(), year: '', event: '' }]
      }))
  };
  
  const removeTimelineItem = (id: string) => {
      setFormData(prev => ({
          ...prev,
          timeline: prev.timeline.filter(item => item.id !== id)
      }))
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl p-8 mx-4 bg-gray-900/50 border border-gray-700 rounded-2xl shadow-2xl shadow-black/50 backdrop-blur-xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <CloseIcon />
        </button>
        <h2 className="text-2xl font-bold text-white mb-6">Edit About Section</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Avatar Image URL</label>
                <input
                    type="text"
                    name="avatarUrl"
                    value={formData.avatarUrl}
                    onChange={handleChange}
                    className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-gray-500"
                />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-gray-500"
                />
                <p className="text-xs text-gray-400 mt-1">Use <code>&lt;Highlight&gt;Text&lt;/Highlight&gt;</code> to style parts of the text.</p>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">CV Download URL</label>
                <input
                    type="text"
                    name="cvUrl"
                    value={formData.cvUrl}
                    onChange={handleChange}
                    className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-gray-500"
                />
            </div>

            <div className="pt-4">
                <h3 className="text-lg font-semibold text-white mb-2">My Journey</h3>
                <div className="space-y-3">
                    {formData.timeline.map((item) => (
                        <div key={item.id} className="flex items-center gap-2">
                            <input
                                type="text"
                                placeholder="Year(s)"
                                value={item.year}
                                onChange={e => handleTimelineChange(item.id, 'year', e.target.value)}
                                className="w-1/3 bg-gray-900/70 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-purple-500 outline-none"
                            />
                            <input
                                type="text"
                                placeholder="Event / Milestone"
                                value={item.event}
                                onChange={e => handleTimelineChange(item.id, 'event', e.target.value)}
                                className="flex-grow bg-gray-900/70 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-1 focus:ring-purple-500 outline-none"
                            />
                            <button type="button" onClick={() => removeTimelineItem(item.id)} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-full transition-colors">
                                <TrashIcon />
                            </button>
                        </div>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={addTimelineItem}
                    className="mt-3 flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 font-semibold"
                >
                    <PlusIcon />
                    Add Milestone
                </button>
            </div>
            
            <div className="pt-6 flex justify-end gap-4">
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
                    Save Changes
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default EditAboutModal;
