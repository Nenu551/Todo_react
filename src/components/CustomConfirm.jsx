import React, { useEffect } from 'react';

/**
 * CustomConfirm Modal Component
 * Renders a premium overlay dialog for critical confirmations.
 * Styled with Tailwind CSS.
 * 
 * @param {boolean} isOpen - Controls whether the modal is visible
 * @param {string} title - Main modal header text
 * @param {string} message - Description message inside the modal
 * @param {function} onConfirm - Confirm callback handler
 * @param {function} onCancel - Cancel callback handler
 */
const CustomConfirm = ({ isOpen, title, message, onConfirm, onCancel }) => {
  
  // Close the modal when the escape key is pressed
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancel();
      } else if (e.key === 'Enter') {
        onConfirm();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onConfirm, onCancel]);

  if (!isOpen) return null;

  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/60 backdrop-blur-sm flex items-center justify-center z-[1000] animate-[fadeIn_0.25s_ease-out]" onClick={onCancel}>
      <div 
        className="w-full max-w-[400px] p-6 text-center bg-[#161621]/95 border border-white/8 rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] animate-[scaleUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)]" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Warning Icon */}
        <div className="text-brand-danger mx-auto mb-4 w-12 h-12 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <h3 className="text-[1.25rem] font-bold text-white mb-2">{title}</h3>
        <p className="text-[0.9rem] text-slate-400 mb-6 leading-relaxed">{message}</p>

        <div className="flex gap-3 justify-center">
          <button 
            className="py-2.5 px-5 rounded-xl text-[0.9rem] font-semibold cursor-pointer transition-all duration-300 bg-white/8 text-white border border-white/10 hover:bg-white/12" 
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            className="py-2.5 px-5 rounded-xl text-[0.9rem] font-semibold cursor-pointer transition-all duration-300 bg-brand-danger text-white border-none shadow-[0_4px_12px_rgba(239,35,60,0.3)] hover:bg-brand-danger-hover" 
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomConfirm;
