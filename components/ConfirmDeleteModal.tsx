
import React from 'react';
import { CloseIcon, TrashIcon } from './Icons';

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  projectTitle?: string;
}

const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({ isOpen, onClose, onConfirm, projectTitle }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="relative w-full max-w-md p-8 mx-4 bg-gray-900/50 border border-gray-700 rounded-2xl shadow-2xl shadow-black/50 backdrop-blur-xl"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
          <CloseIcon />
        </button>
        <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 mb-4">
               <TrashIcon className="h-8 w-8 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Delete Project</h2>
            <p className="text-gray-400 mb-8">
              {projectTitle 
                ? <>Are you sure you want to delete <strong className="font-semibold text-white">"{projectTitle}"</strong>? </>
                : "Are you sure you want to delete this project? "
              }
              This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-8 py-3 font-semibold text-gray-300 bg-white/10 border border-gray-700 rounded-lg transition-all duration-300 hover:bg-white/20"
                >
                    Cancel
                </button>
                <button
                    type="button"
                    onClick={onConfirm}
                    className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg transition-all duration-300 hover:bg-red-700 hover:scale-105 hover:shadow-lg hover:shadow-red-500/50"
                >
                    Delete
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;
