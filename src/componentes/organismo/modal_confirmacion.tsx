import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Check, Bell, FileText } from 'lucide-react';
import { cn } from '../../lib/utils';

export const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-emi-navy/40 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-[32px] shadow-2xl overflow-hidden border border-white/20"
        >
          <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
            <h3 className="text-xl font-black text-emi-navy uppercase tracking-tight">{title}</h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-emi-navy">
              <X size={20} />
            </button>
          </div>
          <div className="p-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }: { isOpen: boolean, onClose: () => void, onConfirm: () => void, title: string, message: string }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title}>
    <div className="text-center space-y-6">
      <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
        <Trash2 size={40} />
      </div>
      <p className="text-lg font-medium text-slate-600">{message}</p>
      <div className="flex gap-4 pt-4">
        <button type="button" onClick={onClose} className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-black hover:bg-gray-200 transition-all">CANCELAR</button>
        <button type="button" onClick={() => { onConfirm(); onClose(); }} className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-black hover:bg-red-600 transition-all shadow-lg shadow-red-500/20">ELIMINAR</button>
      </div>
    </div>
  </Modal>
);

export const AlertModal = ({ isOpen, onClose, title, message, type = 'info' }: { isOpen: boolean, onClose: () => void, title: string, message: string, type?: 'info' | 'success' | 'error' }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title}>
    <div className="text-center space-y-6">
      <div className={cn(
        "w-20 h-20 rounded-full flex items-center justify-center mx-auto",
        type === 'success' ? "bg-green-50 text-green-500" : type === 'error' ? "bg-red-50 text-red-500" : "bg-blue-50 text-blue-500"
      )}>
        {type === 'success' ? <Check size={40} /> : type === 'error' ? <Bell size={40} /> : <FileText size={40} />}
      </div>
      <p className="text-lg font-medium text-slate-600 whitespace-pre-line">{message}</p>
      <button type="button" onClick={onClose} className="w-full py-4 bg-emi-navy text-white rounded-2xl font-black hover:opacity-90 transition-all shadow-lg shadow-emi-navy/20 uppercase">ENTENDIDO</button>
    </div>
  </Modal>
);
