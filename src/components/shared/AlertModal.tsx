import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle2, XCircle, X } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning';
}

export const AlertModal = ({ isOpen, onClose, title, message, type }: AlertModalProps) => {
  const icons = {
    success: <CheckCircle2 className="text-green-500" size={48} />,
    error: <XCircle className="text-red-500" size={48} />,
    warning: <AlertCircle className="text-orange-500" size={48} />
  };

  const colors = {
    success: 'border-green-100 bg-green-50',
    error: 'border-red-100 bg-red-50',
    warning: 'border-orange-100 bg-orange-50'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={cn(
              "relative w-full max-w-md p-8 rounded-[40px] border shadow-2xl bg-white",
              colors[type]
            )}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="mb-6 p-4 bg-white rounded-3xl shadow-sm">
                {icons[type]}
              </div>
              <h3 className="text-2xl font-black text-emi-navy mb-4 uppercase tracking-tight">{title}</h3>
              <p className="text-gray-600 font-medium leading-relaxed mb-8">{message}</p>
              
              <button
                onClick={onClose}
                className={cn(
                  "w-full py-4 rounded-2xl font-black transition-all shadow-lg",
                  type === 'success' ? "bg-green-600 text-white hover:bg-green-700 shadow-green-200" :
                  type === 'error' ? "bg-red-600 text-white hover:bg-red-700 shadow-red-200" :
                  "bg-orange-600 text-white hover:bg-orange-700 shadow-orange-200"
                )}
              >
                ENTENDIDO
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
