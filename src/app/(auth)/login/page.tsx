import React, { useState } from 'react';
import { LogIn } from 'lucide-react';
import { supabase } from '../../../lib/supabase/client';
import { AlertModal } from '../../../componentes/organismo/modal_confirmacion';

const EMI_LOGO_URL = 'data:image/png;base64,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';

interface LoginPageProps {
  onLoginSuccess: (user: any, role: 'admin' | 'empresa') => void;
  onBack: () => void;
}

export const LoginPage = ({ onLoginSuccess, onBack }: LoginPageProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [alertConfig, setAlertConfig] = useState<{ isOpen: boolean, title: string, message: string, type: 'info' | 'success' | 'error' }>({ isOpen: false, title: '', message: '', type: 'info' });

  const handleLogin = async () => {
    if (!email || !password) {
      setAlertConfig({ isOpen: true, title: 'Campos Vacíos', message: 'Por favor complete todos los campos.', type: 'error' });
      return;
    }

    // Admin Check
    if (email === 'admin@emi.bo' && password === 'admin123') {
      onLoginSuccess({ email: 'admin@emi.bo' }, 'admin');
      return;
    }

    // Empresa Check
    try {
      const { data, error } = await supabase
        .from('empresas')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .single();

      if (error || !data) {
        setAlertConfig({ isOpen: true, title: 'Error de Acceso', message: 'Correo o contraseña incorrectos.', type: 'error' });
      } else {
        onLoginSuccess(data, 'empresa');
      }
    } catch (error) {
      console.error('Login error:', error);
      setAlertConfig({ isOpen: true, title: 'Error', message: 'Ocurrió un error al intentar iniciar sesión.', type: 'error' });
    }
  };

  return (
    <div className="max-w-md mx-auto py-20 px-6">
      <div className="bg-white p-12 rounded-[40px] card-shadow text-center">
        <div className="w-20 h-20 bg-emi-navy rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emi-navy/20 overflow-hidden p-2">
          <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain brightness-0 invert" referrerPolicy="no-referrer" />
        </div>
        <h2 className="text-3xl font-black text-emi-navy mb-8 uppercase">INICIAR SESIÓN</h2>
        <div className="space-y-4">
          <div className="relative">
            <LogIn className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="email" 
              placeholder="Correo Electrónico" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emi-navy/10 focus:outline-none font-bold"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="relative">
            <LogIn className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="password" 
              placeholder="Contraseña" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emi-navy/10 focus:outline-none font-bold"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button onClick={handleLogin} className="w-full py-5 bg-emi-navy text-white font-black rounded-2xl hover:opacity-90 transition-all mt-4 shadow-lg shadow-emi-navy/20">
            ENTRAR AL SISTEMA
          </button>
          <button onClick={onBack} className="w-full py-4 text-gray-400 font-bold hover:text-emi-navy transition-all">
            Volver al inicio
          </button>
        </div>
      </div>

      <AlertModal 
        isOpen={alertConfig.isOpen} 
        onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })} 
        title={alertConfig.title} 
        message={alertConfig.message} 
        type={alertConfig.type} 
      />
    </div>
  );
};

export default LoginPage;
