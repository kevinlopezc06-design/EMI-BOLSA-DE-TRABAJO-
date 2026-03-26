import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Key, ShieldCheck, Building2, ArrowRight, Loader2 } from 'lucide-react';

interface LoginProps {
  onLogin: (email: string, pass: string) => Promise<void>;
  onNavigate: (view: string) => void;
}

export const Login = ({ onLogin, onNavigate }: LoginProps) => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onLogin(email, pass);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-emi-cream flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white p-12 rounded-[50px] shadow-2xl shadow-emi-navy/10 border border-gray-100 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-emi-gold/5 rounded-bl-[100px] -mr-16 -mt-16" />
        
        <div className="relative z-10">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-emi-navy rounded-3xl flex items-center justify-center text-emi-gold mx-auto mb-8 shadow-xl shadow-emi-navy/20">
              <ShieldCheck size={40} />
            </div>
            <h2 className="text-4xl font-black text-emi-navy uppercase tracking-tighter mb-2">BIENVENIDO</h2>
            <p className="text-gray-400 font-medium uppercase tracking-widest text-[10px]">Acceso al Sistema de Bolsa de Trabajo</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Correo Electrónico</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                  placeholder="ejemplo@emi.bo"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Contraseña</label>
              <div className="relative">
                <Key className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="password" 
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-5 bg-emi-navy text-white rounded-3xl font-black hover:scale-[1.02] transition-all shadow-xl shadow-emi-navy/20 flex items-center justify-center gap-3 group"
            >
              {isLoading ? <Loader2 className="animate-spin" /> : (
                <>
                  INGRESAR AL SISTEMA
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-gray-100 text-center space-y-4">
            <p className="text-gray-400 text-xs font-medium">¿Tu empresa no está registrada?</p>
            <button 
              onClick={() => onNavigate('register-empresa')}
              className="flex items-center gap-2 px-6 py-3 bg-emi-gold/10 text-emi-navy rounded-2xl font-black text-xs hover:bg-emi-gold/20 transition-all mx-auto"
            >
              <Building2 size={16} />
              SOLICITAR REGISTRO
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
