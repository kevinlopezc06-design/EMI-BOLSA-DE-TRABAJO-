import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  UserCircle, 
  Briefcase, 
  GraduationCap, 
  Handshake, 
  LogIn, 
  ArrowRight, 
  Building, 
  FileText, 
  Phone, 
  MapPin, 
  Globe,
  ChevronRight,
  ArrowLeft,
  Check,
  Search,
  Home as HomeIcon,
  LogOut,
  Bell,
  Users,
  Plus,
  Trash2,
  Edit,
  FileUp,
  Filter,
  User,
  Camera,
  Menu,
  X,
  RefreshCw
} from 'lucide-react';
import { cn } from './lib/utils';
import { CARRERAS } from './types/database';
import type { UserRole, Usuario, Empresa, Postulante, OfertaLaboral, Pasantia, Convenio } from './types/database';

// --- API Helpers ---
const api = {
  get: async (url: string) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  post: async (url: string, data: any) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  put: async (url: string, data: any) => {
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  delete: async (url: string) => {
    const res = await fetch(url, { method: 'DELETE' });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
};

// --- Constants ---
const ADMIN_EMAIL = 'admin@emi.edu.bo';
const ADMIN_PASS = 'admin123';
const EMI_LOGO_URL = 'data:image/png;base64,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';

// --- Components ---

const Navbar = ({ onLoginClick, onHomeClick, user, onLogout }: { onLoginClick: () => void, onHomeClick: () => void, user: any, onLogout: () => void }) => (
  <nav className="flex items-center justify-between px-6 py-4 bg-emi-cream border-b border-emi-navy/10 sticky top-0 z-50">
    <div className="flex items-center gap-4 cursor-pointer" onClick={onHomeClick}>
      <div className="w-16 h-16 bg-emi-navy rounded-lg flex items-center justify-center p-1 shadow-lg shadow-emi-navy/20">
        <div className="w-full h-full bg-white rounded flex items-center justify-center overflow-hidden">
          <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
        </div>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="font-black text-2xl tracking-tight text-emi-navy uppercase">BOLSA DE TRABAJO</span>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ESCUELA MILITAR DE INGENIERÍA</span>
      </div>
    </div>
    <div className="flex items-center gap-4">
      {user ? (
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold text-emi-navy">{user.email}</span>
            <span className="text-[10px] uppercase font-black text-emi-gold">{user.role}</span>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-red-500"
          >
            <LogOut size={20} />
          </button>
        </div>
      ) : (
        <button 
          onClick={onLoginClick}
          className="flex items-center gap-2 px-6 py-3 bg-emi-navy text-white rounded-xl font-black hover:opacity-90 transition-all shadow-lg shadow-emi-navy/20"
        >
          <LogIn size={20} />
          <span className="uppercase text-sm">Iniciar Sesión</span>
        </button>
      )}
    </div>
  </nav>
);

// --- Registration Forms ---

const RegisterEmpresa = ({ onBack }: { onBack: () => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    responsable_nombre: '',
    responsable_celular: '',
    empresa_nombre: '',
    empresa_nit: '',
    empresa_telefono: '',
    empresa_direccion: '',
    empresa_web: '',
  });

  // Custom UI Alert
  const [alertConfig, setAlertConfig] = useState<{ isOpen: boolean, title: string, message: string, type: 'info' | 'success' | 'error' }>({ isOpen: false, title: '', message: '', type: 'info' });

  const handleRegister = async () => {
    if (!formData.responsable_nombre || !formData.responsable_celular || !formData.empresa_nombre || !formData.empresa_nit || !formData.empresa_telefono || !formData.empresa_direccion) {
      setAlertConfig({ isOpen: true, title: 'Campos Incompletos', message: 'Por favor, complete todos los campos obligatorios.', type: 'error' });
      return;
    }

    try {
      await api.post('/api/empresas', {
        ...formData,
        status: 'pendiente'
      });
      
      setAlertConfig({ 
        isOpen: true, 
        title: '¡REGISTRO EXITOSO!', 
        message: 'Su solicitud ha sido enviada correctamente. El administrador de la EMI revisará su información y se pondrá en contacto para entregarle sus credenciales de acceso.', 
        type: 'success' 
      });
    } catch (err: any) {
      setAlertConfig({ isOpen: true, title: 'Error', message: 'No se pudo registrar: ' + err.message, type: 'error' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg overflow-hidden p-1">
            <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <div className="flex items-center gap-4">
            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all", step === 1 ? "bg-emi-orange text-white" : "bg-gray-200 text-gray-500")}>1</div>
            <div className="h-px w-12 bg-gray-200"></div>
            <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all", step === 2 ? "bg-emi-navy text-white" : "bg-gray-200 text-gray-500")}>2</div>
          </div>
        </div>
        <h2 className="text-2xl font-black text-emi-navy">REGISTRO EMPRESA</h2>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-gray-700">Paso 1 - Datos del Responsable</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="relative">
                <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Nombre Completo del Responsable" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-orange"
                  value={formData.responsable_nombre}
                  onChange={e => setFormData({...formData, responsable_nombre: e.target.value})}
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Celular de Contacto" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-orange"
                  value={formData.responsable_celular}
                  onChange={e => setFormData({...formData, responsable_celular: e.target.value})}
                />
              </div>
            </div>
            <button 
              onClick={() => setStep(2)}
              className="w-full py-4 bg-emi-navy text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
            >
              <span>SIGUIENTE PASO</span>
              <ArrowRight size={20} />
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-gray-700">Paso 2 - Información Institucional</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="relative">
                <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Nombre de la empresa" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
                  value={formData.empresa_nombre}
                  onChange={e => setFormData({...formData, empresa_nombre: e.target.value})}
                />
              </div>
              <div className="relative">
                <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="NIT (Número de Identificación Tributaria)" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
                  value={formData.empresa_nit}
                  onChange={e => setFormData({...formData, empresa_nit: e.target.value})}
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Teléfono fijo" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
                  value={formData.empresa_telefono}
                  onChange={e => setFormData({...formData, empresa_telefono: e.target.value})}
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Dirección" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
                  value={formData.empresa_direccion}
                  onChange={e => setFormData({...formData, empresa_direccion: e.target.value})}
                />
              </div>
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Sitio Web (Opcional)" 
                  className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
                  value={formData.empresa_web}
                  onChange={e => setFormData({...formData, empresa_web: e.target.value})}
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setStep(1)}
                className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-all"
              >
                <ArrowLeft size={20} />
                <span>ATRÁS</span>
              </button>
              <button 
                onClick={handleRegister}
                className="flex-[2] py-4 bg-emi-orange text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
              >
                <span>REGISTRAR EMPRESA</span>
                <Check size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AlertModal 
        isOpen={alertConfig.isOpen} 
        onClose={() => {
          setAlertConfig({ ...alertConfig, isOpen: false });
          if (alertConfig.type === 'success') onBack();
        }} 
        title={alertConfig.title} 
        message={alertConfig.message} 
        type={alertConfig.type} 
      />
    </div>
  );
};

// --- Admin Dashboard ---

// --- Admin Dashboard Components ---

const CareerSelector = ({ selected, onChange }: { selected: string[], onChange: (val: string[]) => void }) => {
  const toggleCareer = (career: string) => {
    if (selected.includes(career)) {
      onChange(selected.filter(c => c !== career));
    } else {
      onChange([...selected, career]);
    }
  };

  return (
    <div className="space-y-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Carreras Destinadas (Seleccionar varias)</label>
      <div className="grid grid-cols-2 gap-2">
        {CARRERAS.map(career => (
          <button
            key={career}
            type="button"
            onClick={() => toggleCareer(career)}
            className={cn(
              "px-3 py-2 rounded-xl text-[9px] font-bold border transition-all text-left uppercase leading-tight",
              selected.includes(career) 
                ? "bg-emi-navy text-white border-emi-navy shadow-lg shadow-emi-navy/20" 
                : "bg-white text-gray-500 border-gray-100 hover:border-gray-200"
            )}
          >
            {career}
          </button>
        ))}
      </div>
    </div>
  );
};

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white w-full max-w-2xl rounded-[40px] overflow-hidden shadow-2xl border border-emi-navy/5"
        >
          <div className="px-10 py-8 bg-emi-navy text-white flex items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl" />
            <h3 className="text-2xl font-black uppercase tracking-tight relative z-10">{title}</h3>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-all relative z-10 hover:rotate-90">
              <Plus className="rotate-45" size={28} />
            </button>
          </div>
          <div className="p-10 max-h-[75vh] overflow-y-auto custom-scrollbar">
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }: { isOpen: boolean, onClose: () => void, onConfirm: () => void, title: string, message: string }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title}>
    <div className="text-center space-y-6">
      <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto">
        <Trash2 size={40} className="text-red-500" />
      </div>
      <p className="text-lg font-medium text-slate-600">{message}</p>
      <div className="flex gap-4 pt-4">
        <button type="button" onClick={onClose} className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-black hover:bg-gray-200 transition-all">CANCELAR</button>
        <button type="button" onClick={() => { onConfirm(); onClose(); }} className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-black hover:bg-red-600 transition-all shadow-lg shadow-red-500/20">ELIMINAR</button>
      </div>
    </div>
  </Modal>
);

const AlertModal = ({ isOpen, onClose, title, message, type = 'info' }: { isOpen: boolean, onClose: () => void, title: string, message: string, type?: 'info' | 'success' | 'error' }) => (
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

const AdminDashboard = ({ onLogout }: { onLogout: () => void }) => {
  const [activeMenu, setActiveMenu] = useState('Notificaciones');
  const [pendingCompanies, setPendingCompanies] = useState<Empresa[]>([]);
  const [allCompanies, setAllCompanies] = useState<Empresa[]>([]);
  const [ofertas, setOfertas] = useState<OfertaLaboral[]>([]);
  const [pasantias, setPasantias] = useState<Pasantia[]>([]);
  const [convenios, setConvenios] = useState<Convenio[]>([]);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  // Custom UI Alerts/Confirms
  const [alertConfig, setAlertConfig] = useState<{ isOpen: boolean, title: string, message: string, type: 'info' | 'success' | 'error' }>({ isOpen: false, title: '', message: '', type: 'info' });
  const [confirmConfig, setConfirmConfig] = useState<{ isOpen: boolean, title: string, message: string, onConfirm: () => void }>({ isOpen: false, title: '', message: '', onConfirm: () => {} });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeMenu]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeMenu === 'Notificaciones') {
        const data = await api.get('/api/empresas?status=pendiente');
        if (data) setPendingCompanies(data);
      } else if (activeMenu === 'Empresas') {
        const data = await api.get('/api/empresas');
        if (data) setAllCompanies(data);
      } else if (activeMenu === 'Ofertas Laborales') {
        const data = await api.get('/api/ofertas_laborales');
        if (data) setOfertas(data);
      } else if (activeMenu === 'Pasantías') {
        const data = await api.get('/api/pasantias');
        if (data) setPasantias(data);
      } else if (activeMenu === 'Convenios') {
        const data = await api.get('/api/convenios');
        if (data) setConvenios(data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleOpenModal = (mode: 'add' | 'edit', item: any = null) => {
    setModalMode(mode);
    setEditingItem(item);
    if (mode === 'edit' && item) {
      setFormData({ ...item });
    } else {
      // Default values for new items
      if (activeMenu === 'Ofertas Laborales') setFormData({ puesto: '', empresa_nombre: 'EMI', area: '', carreras: [], descripcion: '', archivo: '', archivo_data: '' });
      else if (activeMenu === 'Pasantías') setFormData({ titulo: '', carreras: [], descripcion: '', archivo: '', archivo_data: '' });
      else if (activeMenu === 'Convenios') setFormData({ titulo: '', detalles: '', archivo: '', archivo_data: '' });
      else if (activeMenu === 'Empresas') setFormData({ empresa_nombre: '', responsable_nombre: '', responsable_celular: '', empresa_nit: '', empresa_telefono: '', empresa_direccion: '', status: 'activo', email: '', password: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    setLoading(true);
    let table = '';
    if (activeMenu === 'Ofertas Laborales') table = 'ofertas_laborales';
    else if (activeMenu === 'Pasantías') table = 'pasantias';
    else if (activeMenu === 'Convenios') table = 'convenios';
    else if (activeMenu === 'Empresas') table = 'empresas';

    const { id, created_at, ...dataToSave } = formData;
    
    // Ensure empresa_id is null if it's "EMI" or not set (for admin posts)
    if (dataToSave.empresa_id === 'EMI' || !dataToSave.empresa_id) {
      delete dataToSave.empresa_id;
    }

    try {
      if (modalMode === 'add') {
        await api.post(`/api/${table}`, dataToSave);
      } else {
        await api.put(`/api/${table}/${id || editingItem.id}`, dataToSave);
      }
      setIsModalOpen(false);
      fetchData();
      setAlertConfig({ isOpen: true, title: 'Éxito', message: 'Registro guardado correctamente.', type: 'success' });
    } catch (error: any) {
      console.error('Error al guardar:', error);
      setAlertConfig({ isOpen: true, title: 'Error', message: 'No se pudo guardar: ' + error.message, type: 'error' });
    }
    setLoading(false);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setAlertConfig({ isOpen: true, title: 'Formato Incorrecto', message: 'Solo se permiten archivos PDF', type: 'error' });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, archivo_data: reader.result as string, archivo: file.name });
      };
      reader.readAsDataURL(file);
    }
  };

  const generateCredentials = async (company: Empresa) => {
    const email = `${company.empresa_nombre.toLowerCase().replace(/\s/g, '')}@emi.bo`;
    const pass = Math.random().toString(36).slice(-8);
    
    setAlertConfig({ 
      isOpen: true, 
      title: '¡EMPRESA APROBADA!', 
      message: `Credenciales generadas:\n\nCorreo: ${email}\nContraseña: ${pass}\n\nPor favor, entregue estos datos a la empresa.`, 
      type: 'success' 
    });
    
    await api.put(`/api/empresas/${company.id}`, { 
      status: 'activo',
      email: email,
      password: pass
    });
    fetchData();
  };

  const handleDelete = async (table: string, id: string) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Confirmar Eliminación',
      message: '¿Está seguro de eliminar este registro? Esta acción no se puede deshacer.',
      onConfirm: async () => {
        try {
          await api.delete(`/api/${table}/${id}`);
          fetchData();
          setAlertConfig({ isOpen: true, title: 'Eliminado', message: 'El registro ha sido eliminado.', type: 'success' });
        } catch (error: any) {
          console.error('Error al eliminar:', error);
          setAlertConfig({ isOpen: true, title: 'Error', message: 'No se pudo eliminar: ' + error.message, type: 'error' });
        }
      }
    });
  };

  return (
    <div className="flex h-screen bg-emi-cream overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <aside className={cn(
        "fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-emi-navy to-sky-600 text-white flex flex-col shrink-0 shadow-2xl z-50 transition-transform duration-300 lg:relative lg:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg overflow-hidden">
                <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-lg tracking-tighter">ADMIN</div>
                <div className="text-[10px] text-emi-gold font-black uppercase tracking-widest">PANEL CONTROL</div>
              </div>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-white/70 hover:text-white">
              <X size={24} />
            </button>
          </div>

          <nav className="space-y-2">
            {[
              { name: 'Notificaciones', icon: Bell },
              { name: 'Empresas', icon: Building2 },
              { name: 'Ofertas Laborales', icon: Briefcase },
              { name: 'Pasantías', icon: GraduationCap },
              { name: 'Convenios', icon: Handshake },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActiveMenu(item.name);
                  setIsMobileMenuOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-bold",
                  activeMenu === item.name 
                    ? "bg-emi-gold text-emi-navy" 
                    : "hover:bg-white/10 text-white/70 hover:text-white"
                )}
              >
                <item.icon size={20} />
                <span>{item.name}</span>
                {item.name === 'Notificaciones' && pendingCompanies.length > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-[10px] px-2 py-1 rounded-full">{pendingCompanies.length}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-red-500/20 text-red-100 transition-all font-bold"
          >
            <LogOut size={20} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-white">
        <header className="px-6 lg:px-10 py-6 flex items-center justify-between border-b border-gray-100 sticky top-0 bg-white z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-emi-navy">
              <Menu size={24} />
            </button>
            <h2 className="text-xl lg:text-2xl font-black text-emi-navy uppercase">{activeMenu}</h2>
          </div>
          <div className="flex items-center gap-4">
            {['Ofertas Laborales', 'Pasantías', 'Convenios', 'Empresas'].includes(activeMenu) && activeMenu !== 'Notificaciones' && (
              <button 
                onClick={() => handleOpenModal('add')}
                className="flex items-center gap-2 px-4 lg:px-6 py-2 bg-emi-navy text-white rounded-xl font-bold hover:opacity-90 transition-all text-sm lg:text-base"
              >
                <Plus size={18} />
                <span className="hidden sm:inline">Agregar Nuevo</span>
                <span className="sm:hidden">Nuevo</span>
              </button>
            )}
          </div>
        </header>

        <div className="p-10">
          {loading && !isModalOpen ? (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-emi-navy border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="space-y-6">
              {activeMenu === 'Notificaciones' && (
                <div className="grid grid-cols-1 gap-4">
                  {pendingCompanies.length > 0 ? pendingCompanies.map(company => (
                    <div key={company.id} className="p-6 bg-white rounded-2xl border border-gray-100 card-shadow flex items-center justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-emi-navy">{company.empresa_nombre}</h4>
                        <p className="text-sm text-gray-500">Responsable: {company.responsable_nombre} ({company.responsable_celular})</p>
                      </div>
                      <button 
                        onClick={() => generateCredentials(company)}
                        className="px-6 py-2 bg-emi-orange text-white rounded-xl font-bold hover:opacity-90 transition-all flex items-center gap-2"
                      >
                        <LogIn size={18} />
                        <span>GENERAR CORREO Y CONTRASEÑA</span>
                      </button>
                    </div>
                  )) : (
                    <div className="text-center py-20 text-gray-400">No hay nuevas solicitudes de registro.</div>
                  )}
                </div>
              )}

              {activeMenu === 'Empresas' && (
                <div className="bg-white rounded-[32px] border border-gray-100 card-shadow overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100">
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Empresa</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Responsable</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Celular</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">NIT</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Credenciales</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Estado</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allCompanies.map(company => (
                        <tr key={company.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-bold text-emi-navy">{company.empresa_nombre}</div>
                            <div className="text-[10px] text-gray-400 uppercase">{company.empresa_direccion}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600 font-medium">{company.responsable_nombre}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{company.responsable_celular}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{company.empresa_nit}</td>
                          <td className="px-6 py-4">
                            {company.email ? (
                              <div className="text-[10px] font-bold text-emi-navy">
                                <div>{company.email}</div>
                                <div className="text-gray-400">Pass: {company.password}</div>
                              </div>
                            ) : (
                              <span className="text-[10px] text-gray-300 italic">No generadas</span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <span className={cn(
                              "px-3 py-1 rounded-full text-[10px] font-black uppercase",
                              company.status === 'activo' ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
                            )}>
                              {company.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button onClick={() => handleOpenModal('edit', company)} className="p-2 text-gray-400 hover:text-emi-navy transition-colors"><Edit size={18} /></button>
                              <button onClick={() => handleDelete('empresas', company.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {['Ofertas Laborales', 'Pasantías', 'Convenios'].includes(activeMenu) && (
                <div className="bg-white rounded-[32px] border border-gray-100 card-shadow overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100">
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Título / Puesto</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Empresa</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Categoría</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">PDF</th>
                        <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(activeMenu === 'Ofertas Laborales' ? ofertas : activeMenu === 'Pasantías' ? pasantias : convenios).map((item: any) => (
                        <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-bold text-emi-navy">{item.puesto || item.titulo}</div>
                            <div className="text-[10px] text-gray-400 uppercase line-clamp-1">{item.descripcion || item.detalles}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600 font-medium">{item.empresa_nombre || 'EMI'}</td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1 max-w-[200px]">
                              {(item.carreras && item.carreras.length > 0) ? (
                                item.carreras.map((c: string) => (
                                  <span key={c} className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-[8px] font-black uppercase whitespace-nowrap">
                                    {c}
                                  </span>
                                ))
                              ) : (
                                <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-black uppercase">
                                  {item.area || item.carrera || 'General'}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {item.archivo_data ? (
                              <a href={item.archivo_data} download={item.archivo || 'documento.pdf'} className="text-emi-orange hover:underline flex items-center gap-1 text-xs font-bold">
                                <FileText size={14} /> PDF
                              </a>
                            ) : (
                              <span className="text-gray-300 text-xs">-</span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button onClick={() => handleOpenModal('edit', item)} className="p-2 text-gray-400 hover:text-emi-navy transition-colors"><Edit size={18} /></button>
                              <button onClick={() => handleDelete(activeMenu === 'Ofertas Laborales' ? 'ofertas_laborales' : activeMenu === 'Pasantías' ? 'pasantias' : 'convenios', item.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>

        {/* CRUD Modal */}
        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          title={`${modalMode === 'add' ? 'Agregar' : 'Editar'} ${activeMenu}`}
        >
          <div className="space-y-4">
            {activeMenu === 'Empresas' && (
              <>
                <input type="text" placeholder="Nombre Empresa" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10" value={formData.empresa_nombre || ''} onChange={e => setFormData({...formData, empresa_nombre: e.target.value})} />
                <input type="text" placeholder="Responsable" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10" value={formData.responsable_nombre || ''} onChange={e => setFormData({...formData, responsable_nombre: e.target.value})} />
                <input type="text" placeholder="Celular" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10" value={formData.responsable_celular || ''} onChange={e => setFormData({...formData, responsable_celular: e.target.value})} />
                <input type="text" placeholder="NIT" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10" value={formData.empresa_nit || ''} onChange={e => setFormData({...formData, empresa_nit: e.target.value})} />
                <input type="text" placeholder="Dirección" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10" value={formData.empresa_direccion || ''} onChange={e => setFormData({...formData, empresa_direccion: e.target.value})} />
                
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-black text-emi-navy uppercase tracking-widest">Credenciales de Acceso</label>
                    <button 
                      onClick={() => {
                        const randomPass = Math.random().toString(36).slice(-8);
                        const cleanName = (formData.empresa_nombre || 'empresa').toLowerCase().replace(/\s+/g, '');
                        const randomEmail = `${cleanName}${Math.floor(Math.random() * 1000)}@emi.bo`;
                        setFormData({...formData, email: randomEmail, password: randomPass});
                      }}
                      className="text-[10px] font-bold text-emi-gold hover:text-emi-navy transition-colors flex items-center gap-1"
                    >
                      <RefreshCw size={10} /> GENERAR
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="email" placeholder="Correo" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 text-sm" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} />
                    <input type="text" placeholder="Contraseña" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 text-sm" value={formData.password || ''} onChange={e => setFormData({...formData, password: e.target.value})} />
                  </div>
                </div>
              </>
            )}

            {activeMenu === 'Ofertas Laborales' && (
              <>
                <input type="text" placeholder="Puesto" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 font-bold" value={formData.puesto || ''} onChange={e => setFormData({...formData, puesto: e.target.value})} />
                <input type="text" placeholder="Empresa" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 font-bold" value={formData.empresa_nombre || ''} onChange={e => setFormData({...formData, empresa_nombre: e.target.value})} />
                <CareerSelector 
                  selected={formData.carreras || []} 
                  onChange={val => setFormData({...formData, carreras: val})} 
                />
                <textarea placeholder="Descripción" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 h-32 font-medium" value={formData.descripcion || ''} onChange={e => setFormData({...formData, descripcion: e.target.value})} />
              </>
            )}

            {activeMenu === 'Pasantías' && (
              <>
                <input type="text" placeholder="Título Pasantía" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 font-bold" value={formData.titulo || ''} onChange={e => setFormData({...formData, titulo: e.target.value})} />
                <CareerSelector 
                  selected={formData.carreras || []} 
                  onChange={val => setFormData({...formData, carreras: val})} 
                />
                <textarea placeholder="Descripción / Requisitos" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 h-32 font-medium" value={formData.descripcion || ''} onChange={e => setFormData({...formData, descripcion: e.target.value})} />
              </>
            )}

            {activeMenu === 'Convenios' && (
              <>
                <input type="text" placeholder="Título Convenio" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10" value={formData.titulo || ''} onChange={e => setFormData({...formData, titulo: e.target.value})} />
                <textarea placeholder="Detalles del Convenio" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 h-32" value={formData.detalles || ''} onChange={e => setFormData({...formData, detalles: e.target.value})} />
              </>
            )}

            {['Ofertas Laborales', 'Pasantías', 'Convenios'].includes(activeMenu) && (
              <div className="p-4 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                <label className="flex flex-col items-center gap-2 cursor-pointer">
                  <FileUp className="text-gray-400" size={32} />
                  <span className="text-sm font-bold text-gray-500">
                    {formData.archivo ? `Archivo: ${formData.archivo}` : 'Subir Convocatoria PDF'}
                  </span>
                  <input type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
                </label>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-xl font-bold hover:bg-gray-200 transition-all">CANCELAR</button>
              <button onClick={handleSave} className="flex-[2] py-4 bg-emi-navy text-white rounded-xl font-bold hover:opacity-90 transition-all">GUARDAR CAMBIOS</button>
            </div>
          </div>
        </Modal>

        <ConfirmModal 
          isOpen={confirmConfig.isOpen} 
          onClose={() => setConfirmConfig({ ...confirmConfig, isOpen: false })} 
          onConfirm={confirmConfig.onConfirm} 
          title={confirmConfig.title} 
          message={confirmConfig.message} 
        />

        <AlertModal 
          isOpen={alertConfig.isOpen} 
          onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })} 
          title={alertConfig.title} 
          message={alertConfig.message} 
          type={alertConfig.type} 
        />
      </main>
    </div>
  );
};

// --- Empresa Dashboard (Restricted to own data) ---

const EmpresaDashboard = ({ empresa, onLogout, onUpdateEmpresa }: { empresa: Empresa, onLogout: () => void, onUpdateEmpresa: (updated: Empresa) => void }) => {
  const [activeMenu, setActiveMenu] = useState('Ofertas Laborales');
  const [ofertas, setOfertas] = useState<OfertaLaboral[]>([]);
  const [pasantias, setPasantias] = useState<Pasantia[]>([]);
  const [convenios, setConvenios] = useState<Convenio[]>([]);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  // Custom UI Alerts/Confirms
  const [alertConfig, setAlertConfig] = useState<{ isOpen: boolean, title: string, message: string, type: 'info' | 'success' | 'error' }>({ isOpen: false, title: '', message: '', type: 'info' });
  const [confirmConfig, setConfirmConfig] = useState<{ isOpen: boolean, title: string, message: string, onConfirm: () => void }>({ isOpen: false, title: '', message: '', onConfirm: () => {} });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeMenu]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeMenu === 'Ofertas Laborales') {
        const data = await api.get(`/api/ofertas_laborales?empresa_id=${empresa.id}`);
        if (data) setOfertas(data);
      } else if (activeMenu === 'Pasantías') {
        const data = await api.get(`/api/pasantias?empresa_id=${empresa.id}`);
        if (data) setPasantias(data);
      } else if (activeMenu === 'Convenios') {
        const data = await api.get(`/api/convenios?empresa_id=${empresa.id}`);
        if (data) setConvenios(data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleOpenModal = (mode: 'add' | 'edit', item: any = null) => {
    setModalMode(mode);
    setEditingItem(item);
    if (mode === 'edit' && item) {
      setFormData({ ...item });
    } else {
      // Default values for new items
      if (activeMenu === 'Ofertas Laborales') setFormData({ puesto: '', empresa_nombre: empresa.empresa_nombre, empresa_id: empresa.id, area: '', carreras: [], descripcion: '', archivo: '', archivo_data: '' });
      else if (activeMenu === 'Pasantías') setFormData({ titulo: '', empresa_id: empresa.id, carreras: [], descripcion: '', archivo: '', archivo_data: '' });
      else if (activeMenu === 'Convenios') setFormData({ titulo: '', empresa_id: empresa.id, detalles: '', archivo: '', archivo_data: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    let table = '';
    if (activeMenu === 'Ofertas Laborales') table = 'ofertas_laborales';
    else if (activeMenu === 'Pasantías') table = 'pasantias';
    else if (activeMenu === 'Convenios') table = 'convenios';

    const { id, created_at, ...dataToSave } = formData;
    
    if (activeMenu === 'Perfil') {
      table = 'empresas';
      // Optimistic update for profile
      onUpdateEmpresa({ ...empresa, ...dataToSave });
      setIsModalOpen(false);
    } else {
      setLoading(true);
      // Force empresa_id to be current company
      dataToSave.empresa_id = empresa.id;
      if (activeMenu === 'Ofertas Laborales') dataToSave.empresa_nombre = empresa.empresa_nombre;
    }

    try {
      if (modalMode === 'add') {
        await api.post(`/api/${table}`, dataToSave);
      } else {
        await api.put(`/api/${table}/${id || editingItem.id}`, dataToSave);
      }
      
      if (activeMenu !== 'Perfil') {
        setIsModalOpen(false);
        fetchData();
      }
      
      setAlertConfig({ isOpen: true, title: 'Éxito', message: 'Registro guardado correctamente.', type: 'success' });
    } catch (error: any) {
      console.error('Error al guardar:', error);
      if (activeMenu === 'Perfil') {
        // Rollback if needed, but for now just alert
        onUpdateEmpresa(empresa);
      }
      setAlertConfig({ isOpen: true, title: 'Error', message: 'No se pudo guardar: ' + error.message, type: 'error' });
    }
    setLoading(false);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setAlertConfig({ isOpen: true, title: 'Formato Incorrecto', message: 'Solo se permiten archivos PDF', type: 'error' });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, archivo_data: reader.result as string, archivo: file.name });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = async (table: string, id: string) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Confirmar Eliminación',
      message: '¿Está seguro de eliminar este registro? Esta acción no se puede deshacer.',
      onConfirm: async () => {
        try {
          await api.delete(`/api/${table}/${id}`);
          fetchData();
          setAlertConfig({ isOpen: true, title: 'Eliminado', message: 'El registro ha sido eliminado.', type: 'success' });
        } catch (error: any) {
          console.error('Error al eliminar:', error);
          setAlertConfig({ isOpen: true, title: 'Error', message: 'No se pudo eliminar: ' + error.message, type: 'error' });
        }
      }
    });
  };

  return (
    <div className="flex h-screen bg-emi-cream overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <aside className={cn(
        "fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-emi-navy to-sky-600 text-white flex flex-col shrink-0 shadow-2xl z-50 transition-transform duration-300 lg:relative lg:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg overflow-hidden">
                <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-lg tracking-tighter truncate max-w-[140px] uppercase">{empresa.empresa_nombre}</div>
                <div className="text-[10px] text-emi-gold font-black uppercase tracking-widest">PANEL EMPRESA</div>
              </div>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-white/70 hover:text-white">
              <X size={24} />
            </button>
          </div>

          <nav className="space-y-2">
            {[
              { name: 'Ofertas Laborales', icon: Briefcase },
              { name: 'Pasantías', icon: GraduationCap },
              { name: 'Convenios', icon: Handshake },
              { name: 'Perfil', icon: User },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActiveMenu(item.name);
                  setIsMobileMenuOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-bold",
                  activeMenu === item.name 
                    ? "bg-emi-gold text-emi-navy" 
                    : "hover:bg-white/10 text-white/70 hover:text-white"
                )}
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-red-500/20 text-red-100 transition-all font-bold"
          >
            <LogOut size={20} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-white">
        <header className="px-6 lg:px-10 py-6 flex items-center justify-between border-b border-gray-100 sticky top-0 bg-white z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-emi-navy">
              <Menu size={24} />
            </button>
            <h2 className="text-xl lg:text-2xl font-black text-emi-navy uppercase">{activeMenu}</h2>
          </div>
          {activeMenu !== 'Perfil' && (
            <button 
              onClick={() => handleOpenModal('add')}
              className="flex items-center gap-2 px-4 lg:px-6 py-2 bg-emi-navy text-white rounded-xl font-bold hover:opacity-90 transition-all text-sm lg:text-base"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Agregar Nuevo</span>
              <span className="sm:hidden">Nuevo</span>
            </button>
          )}
        </header>

        <div className="p-10">
          {loading && !isModalOpen ? (
            <div className="flex justify-center py-20">
              <div className="w-12 h-12 border-4 border-emi-navy border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : activeMenu === 'Perfil' ? (
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="bg-white rounded-[32px] border border-gray-100 card-shadow p-8">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="relative group">
                    <div className="w-40 h-40 bg-gray-100 rounded-2xl overflow-hidden border-4 border-white shadow-xl flex items-center justify-center">
                      {empresa.logo_data ? (
                        <img src={empresa.logo_data} alt="Logo" className="w-full h-full object-cover" />
                      ) : (
                        <Building2 size={64} className="text-gray-300" />
                      )}
                    </div>
                    <label className="absolute -bottom-4 -right-4 w-12 h-12 bg-emi-navy text-white rounded-xl flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-transform">
                      <Camera size={20} />
                      <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = async () => {
                            const logo_data = reader.result as string;
                            // Optimistic update
                            onUpdateEmpresa({ ...empresa, logo_data, logo: file.name });
                            
                            try {
                              await api.put(`/api/empresas/${empresa.id}`, { logo_data, logo: file.name });
                              setAlertConfig({ isOpen: true, title: 'Éxito', message: 'Logo actualizado correctamente.', type: 'success' });
                            } catch (err: any) {
                              setAlertConfig({ isOpen: true, title: 'Error', message: 'No se pudo actualizar el logo: ' + err.message, type: 'error' });
                              // Rollback
                              onUpdateEmpresa(empresa);
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }} />
                    </label>
                  </div>

                  <div className="flex-1 space-y-6 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Nombre de la Empresa</label>
                        <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={empresa.empresa_nombre} readOnly />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">NIT</label>
                        <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={empresa.empresa_nit} readOnly />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Responsable</label>
                        <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={empresa.responsable_nombre} readOnly />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Celular Responsable</label>
                        <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={empresa.responsable_celular} readOnly />
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-100">
                      <button 
                        onClick={() => {
                          setModalMode('edit');
                          setEditingItem(empresa);
                          setFormData({ ...empresa });
                          setIsModalOpen(true);
                        }}
                        className="w-full py-4 bg-emi-navy text-white rounded-xl font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2"
                      >
                        <Edit size={18} />
                        <span>EDITAR INFORMACIÓN</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[32px] border border-gray-100 card-shadow overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Título / Puesto</th>
                    <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">Categoría</th>
                    <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase">PDF</th>
                    <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {(activeMenu === 'Ofertas Laborales' ? ofertas : activeMenu === 'Pasantías' ? pasantias : convenios).map((item: any) => (
                    <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-emi-navy">{item.puesto || item.titulo}</div>
                        <div className="text-[10px] text-gray-400 uppercase line-clamp-1">{item.descripcion || item.detalles}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1 max-w-[200px]">
                          {(item.carreras && item.carreras.length > 0) ? (
                            item.carreras.map((c: string) => (
                              <span key={c} className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-[8px] font-black uppercase whitespace-nowrap">
                                {c}
                              </span>
                            ))
                          ) : (
                            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-black uppercase">
                              {item.area || item.carrera || 'General'}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {item.archivo_data ? (
                          <div className="flex items-center gap-2 text-green-600 font-bold text-[10px]">
                            <Check size={14} /> PDF CARGADO
                          </div>
                        ) : (
                          <div className="text-gray-300 text-[10px]">SIN ARCHIVO</div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleOpenModal('edit', item)} className="p-2 text-gray-400 hover:text-emi-navy transition-colors"><Edit size={18} /></button>
                          <button onClick={() => handleDelete(activeMenu === 'Ofertas Laborales' ? 'ofertas_laborales' : activeMenu === 'Pasantías' ? 'pasantias' : 'convenios', item.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <Modal isOpen={isModalOpen} title={`${modalMode === 'add' ? 'Agregar' : 'Editar'} ${activeMenu}`} onClose={() => setIsModalOpen(false)}>
          <div className="space-y-4">
            {activeMenu === 'Perfil' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase">Nombre Empresa</label>
                    <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={formData.empresa_nombre || ''} onChange={e => setFormData({...formData, empresa_nombre: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase">NIT</label>
                    <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={formData.empresa_nit || ''} onChange={e => setFormData({...formData, empresa_nit: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase">Teléfono</label>
                    <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={formData.empresa_telefono || ''} onChange={e => setFormData({...formData, empresa_telefono: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase">Web</label>
                    <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={formData.empresa_web || ''} onChange={e => setFormData({...formData, empresa_web: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase">Dirección</label>
                  <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={formData.empresa_direccion || ''} onChange={e => setFormData({...formData, empresa_direccion: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase">Responsable</label>
                    <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={formData.responsable_nombre || ''} onChange={e => setFormData({...formData, responsable_nombre: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-gray-400 uppercase">Celular Responsable</label>
                    <input type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none font-bold" value={formData.responsable_celular || ''} onChange={e => setFormData({...formData, responsable_celular: e.target.value})} />
                  </div>
                </div>
              </>
            )}

            {activeMenu === 'Ofertas Laborales' && (
              <>
                <input type="text" placeholder="Puesto / Cargo" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 font-bold" value={formData.puesto || ''} onChange={e => setFormData({...formData, puesto: e.target.value})} />
                <CareerSelector 
                  selected={formData.carreras || []} 
                  onChange={val => setFormData({...formData, carreras: val})} 
                />
                <textarea placeholder="Descripción" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 h-32 font-medium" value={formData.descripcion || ''} onChange={e => setFormData({...formData, descripcion: e.target.value})} />
              </>
            )}

            {activeMenu === 'Pasantías' && (
              <>
                <input type="text" placeholder="Título Pasantía" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 font-bold" value={formData.titulo || ''} onChange={e => setFormData({...formData, titulo: e.target.value})} />
                <CareerSelector 
                  selected={formData.carreras || []} 
                  onChange={val => setFormData({...formData, carreras: val})} 
                />
                <textarea placeholder="Descripción / Requisitos" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 h-32 font-medium" value={formData.descripcion || ''} onChange={e => setFormData({...formData, descripcion: e.target.value})} />
              </>
            )}

            {activeMenu === 'Convenios' && (
              <>
                <input type="text" placeholder="Título Convenio" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10" value={formData.titulo || ''} onChange={e => setFormData({...formData, titulo: e.target.value})} />
                <textarea placeholder="Detalles del Convenio" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-emi-navy/10 h-32" value={formData.detalles || ''} onChange={e => setFormData({...formData, detalles: e.target.value})} />
              </>
            )}

            {activeMenu !== 'Perfil' && (
              <div className="p-4 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                <label className="flex flex-col items-center gap-2 cursor-pointer">
                  <FileUp className="text-gray-400" size={32} />
                  <span className="text-sm font-bold text-gray-500">
                    {formData.archivo ? `Archivo: ${formData.archivo}` : 'Subir Convocatoria PDF'}
                  </span>
                  <input type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
                </label>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-xl font-bold hover:bg-gray-200 transition-all">CANCELAR</button>
              <button onClick={handleSave} className="flex-[2] py-4 bg-emi-navy text-white rounded-xl font-bold hover:opacity-90 transition-all">GUARDAR CAMBIOS</button>
            </div>
          </div>
        </Modal>

        <ConfirmModal 
          isOpen={confirmConfig.isOpen} 
          onClose={() => setConfirmConfig({ ...confirmConfig, isOpen: false })} 
          onConfirm={confirmConfig.onConfirm} 
          title={confirmConfig.title} 
          message={confirmConfig.message} 
        />

        <AlertModal 
          isOpen={alertConfig.isOpen} 
          onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })} 
          title={alertConfig.title} 
          message={alertConfig.message} 
          type={alertConfig.type} 
        />
      </main>
    </div>
  );
};

// --- Postulante Dashboard (Open Access) ---

const PostulanteDashboard = ({ onBack }: { onBack: () => void }) => {
  const [activeMenu, setActiveMenu] = useState('Inicio');
  const [careerFilter, setCareerFilter] = useState<string>('TODAS');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (activeMenu !== 'Inicio') {
      fetchItems();
    }
  }, [activeMenu, careerFilter]);

  const fetchItems = async () => {
    setLoading(true);
    let table = '';
    if (activeMenu === 'Ofertas Laborales') table = 'ofertas_laborales';
    else if (activeMenu === 'Pasantías') table = 'pasantias';
    else if (activeMenu === 'Convenios') table = 'convenios';

    try {
      const data = await api.get(`/api/${table}`);
      
      if (data) {
        if (careerFilter !== 'TODAS') {
          const filtered = data.filter((item: any) => {
            if (item.carreras) {
              return item.carreras.includes(careerFilter);
            }
            return item.area === careerFilter || item.carrera === careerFilter || !careerFilter;
          });
          setItems(filtered);
        } else {
          setItems(data);
        }
      }
    } catch (error) {
      console.error('Error fetching items:', error);
    }
    setLoading(false);
  };

  return (
    <div className="flex h-screen bg-emi-cream overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <aside className={cn(
        "fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-emi-navy to-sky-600 text-white flex flex-col shrink-0 shadow-2xl z-50 transition-transform duration-300 lg:relative lg:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg overflow-hidden">
                <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-lg tracking-tighter">BOLSA</div>
                <div className="text-[10px] text-emi-gold font-black uppercase tracking-widest">POSTULANTE</div>
              </div>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-white/70 hover:text-white">
              <X size={24} />
            </button>
          </div>

          <nav className="space-y-2">
            {[
              { name: 'Inicio', icon: HomeIcon },
              { name: 'Ofertas Laborales', icon: Briefcase },
              { name: 'Pasantías', icon: GraduationCap },
              { name: 'Convenios', icon: Handshake },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActiveMenu(item.name);
                  setIsMobileMenuOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-bold",
                  activeMenu === item.name 
                    ? "bg-emi-gold text-emi-navy" 
                    : "hover:bg-white/10 text-white/70 hover:text-white"
                )}
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8">
          <button 
            onClick={onBack}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition-all font-bold"
          >
            <ArrowLeft size={20} />
            <span>Regresar página inicial</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-white">
        <header className="px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-100 sticky top-0 bg-white z-10 gap-4">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-emi-navy">
              <Menu size={24} />
            </button>
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Buscar en el sistema..." 
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emi-navy/10 focus:outline-none text-sm"
              />
            </div>
          </div>
          {activeMenu !== 'Inicio' && (
            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
              <Filter size={18} className="text-gray-400 shrink-0" />
              <select 
                value={careerFilter}
                onChange={(e) => setCareerFilter(e.target.value)}
                className="bg-gray-50 border-none rounded-xl px-4 py-2 text-sm font-bold text-emi-navy focus:outline-none whitespace-nowrap"
              >
                <option value="TODAS">TODAS LAS CARRERAS</option>
                {CARRERAS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          )}
        </header>

        <div className="p-10">
          {activeMenu === 'Inicio' ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="text-4xl font-black text-emi-navy mb-2">Bienvenido, Postulante</h2>
              <p className="text-gray-500 text-lg mb-12">Explora oportunidades laborales y pasantías exclusivas para la comunidad EMI.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { name: 'Ofertas Laborales', icon: Briefcase, color: 'bg-blue-600', btn: 'EXPLORAR AHORA' },
                  { name: 'Pasantías', icon: GraduationCap, color: 'bg-emi-orange', btn: 'EXPLORAR AHORA' },
                  { name: 'Convenios', icon: Handshake, color: 'bg-green-600', btn: 'VER CONVENIOS' },
                ].map((card) => (
                  <motion.div 
                    key={card.name}
                    whileHover={{ y: -5 }}
                    onClick={() => setActiveMenu(card.name)}
                    className="bg-white p-8 rounded-3xl border border-gray-100 card-shadow flex flex-col cursor-pointer"
                  >
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", card.color.replace('bg-', 'bg-opacity-10 bg-'))}>
                      <card.icon size={28} className={card.color.replace('bg-', 'text-')} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{card.name}</h3>
                    <p className="text-gray-500 text-sm mb-8 flex-1">Accede a la información más reciente sobre {card.name.toLowerCase()} en la EMI.</p>
                    <button className={cn("w-full py-3 text-white rounded-xl font-bold transition-all", card.color)}>
                      {card.btn}
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black text-emi-navy uppercase">{activeMenu}</h2>
                <button onClick={() => setActiveMenu('Inicio')} className="text-gray-400 font-bold flex items-center gap-1"><ArrowLeft size={16} /> Volver</button>
              </div>

              {loading ? (
                <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-emi-navy border-t-transparent rounded-full animate-spin"></div></div>
              ) : items.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {items.map(item => (
                    <div key={item.id} className="p-6 bg-white rounded-2xl border border-gray-100 card-shadow hover:border-emi-navy transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-xl font-bold text-emi-navy">{item.puesto || item.titulo}</h4>
                        <div className="flex flex-wrap gap-1">
                          {(item.carreras && item.carreras.length > 0) ? (
                            item.carreras.map((c: string) => (
                              <span key={c} className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-[8px] font-black uppercase">
                                {c}
                              </span>
                            ))
                          ) : (
                            <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-black uppercase">
                              {item.area || item.carrera || 'General'}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-gray-500 text-sm mb-6 line-clamp-3">{item.descripcion || item.detalles}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xs font-bold text-emi-orange">{item.empresa_nombre || 'EMI'}</span>
                        <div className="flex items-center gap-3">
                          {item.archivo_data && (
                            <a 
                              href={item.archivo_data} 
                              download={item.archivo || 'convocatoria.pdf'}
                              onClick={(e) => e.stopPropagation()}
                              className="p-2 bg-gray-100 text-gray-500 rounded-lg hover:bg-emi-navy hover:text-white transition-all"
                              title="Descargar Convocatoria PDF"
                            >
                              <FileText size={16} />
                            </a>
                          )}
                          <button className="text-emi-navy font-black text-xs flex items-center gap-1">VER MÁS <ChevronRight size={14} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 text-gray-400">No se encontraron resultados para esta categoría.</div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<'home' | 'register-empresa' | 'postulante' | 'login' | 'admin' | 'empresa-dashboard'>('home');
  const [user, setUser] = useState<any>(null);
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  // Custom UI Alert
  const [alertConfig, setAlertConfig] = useState<{ isOpen: boolean, title: string, message: string, type: 'info' | 'success' | 'error' }>({ isOpen: false, title: '', message: '', type: 'info' });

  const handleLogin = async () => {
    // Admin Login
    if (loginData.email === ADMIN_EMAIL && loginData.password === ADMIN_PASS) {
      const adminUser = { email: ADMIN_EMAIL, role: 'admin' };
      setUser(adminUser);
      setView('admin');
      return;
    }

    // Company Login
    try {
      const companies = await api.get('/api/empresas');
      const data = companies.find((c: any) => c.email === loginData.email && c.password === loginData.password && c.status === 'activo');

      if (data) {
        setUser({ ...data, role: 'empresa' });
        setView('empresa-dashboard');
      } else {
        setAlertConfig({ isOpen: true, title: 'Acceso Denegado', message: 'Credenciales incorrectas o empresa no activa', type: 'error' });
      }
    } catch (error) {
      setAlertConfig({ isOpen: true, title: 'Error', message: 'No se pudo iniciar sesión', type: 'error' });
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {view !== 'admin' && view !== 'postulante' && view !== 'empresa-dashboard' && (
        <Navbar 
          onLoginClick={() => setView('login')} 
          onHomeClick={() => setView('home')}
          user={user}
          onLogout={handleLogout}
        />
      )}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col min-h-screen">
              {/* Hero Section */}
              <div className="bg-gradient-to-br from-emi-navy to-sky-400 text-white pt-24 pb-40 px-6 relative overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-emi-gold/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
                
                <div className="max-w-6xl mx-auto text-center relative z-10">
                  <motion.div 
                    initial={{ y: -20, opacity: 0 }} 
                    animate={{ y: 0, opacity: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30 mb-8"
                  >
                    <Briefcase size={14} className="text-emi-gold" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">OPORTUNIDADES PROFESIONALES</span>
                  </motion.div>
                  
                  <motion.h1 
                    initial={{ y: 20, opacity: 0 }} 
                    animate={{ y: 0, opacity: 1 }} 
                    className="text-7xl md:text-9xl font-black mb-8 tracking-tighter drop-shadow-xl"
                  >
                    BOLSA DE <span className="text-emi-gold">TRABAJO</span>
                  </motion.h1>
                  
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }} 
                    animate={{ y: 0, opacity: 1 }} 
                    transition={{ delay: 0.1 }}
                    className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-medium leading-relaxed"
                  >
                    Conectamos el talento de excelencia de la <span className="text-white font-bold">EMI</span> con las mejores empresas del país. Tu futuro profesional comienza aquí.
                  </motion.p>
                </div>
              </div>

              {/* Main Cards Section */}
              <div className="max-w-6xl mx-auto px-6 -mt-24 relative z-20 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <motion.div 
                    whileHover={{ y: -10 }} 
                    onClick={() => setView('register-empresa')} 
                    className="bg-white p-12 rounded-[40px] shadow-2xl shadow-black/10 cursor-pointer group border-b-8 border-emi-gold/20 hover:border-emi-gold transition-all"
                  >
                    <div className="w-20 h-20 bg-emi-cream rounded-3xl flex items-center justify-center mb-8 group-hover:bg-emi-navy transition-colors">
                      <Building2 size={40} className="text-emi-navy group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-4xl font-black mb-4 text-emi-navy">Registro de Empresa</h3>
                    <p className="text-slate-500 text-lg leading-relaxed">Registra tu empresa, convenios y publica vacantes exclusivas.</p>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -10 }} 
                    onClick={() => setView('postulante')} 
                    className="bg-emi-navy p-12 rounded-[40px] shadow-2xl shadow-emi-navy/20 cursor-pointer group border-b-8 border-white/10 hover:border-emi-gold transition-all"
                  >
                    <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-emi-gold transition-colors">
                      <UserCircle size={40} className="text-emi-gold group-hover:text-emi-navy transition-colors" />
                    </div>
                    <h3 className="text-4xl font-black mb-4 text-white">Postulante</h3>
                    <p className="text-white/70 text-lg leading-relaxed">Visualiza ofertas laborales y pasantías exclusivas para la EMI.</p>
                  </motion.div>
                </div>

                {/* Bottom Cards Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                  {[
                    { title: 'CONVENIOS', icon: Handshake, desc: 'Alianzas estratégicas con las empresas más importantes del país para fortalecer tu desarrollo.' },
                    { title: 'PASANTÍAS', icon: GraduationCap, desc: 'Inicia tu experiencia profesional en entornos reales de trabajo con el respaldo de la EMI.' },
                    { title: 'OFERTAS LABORALES', icon: Briefcase, desc: 'Accede a vacantes exclusivas diseñadas para el perfil de excelencia de nuestros estudiantes.' },
                  ].map((item, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.05 }}
                      className="bg-white p-10 rounded-[32px] shadow-xl shadow-black/5 flex flex-col gap-6 border border-emi-navy/5"
                    >
                      <div className="w-14 h-14 bg-emi-cream rounded-2xl flex items-center justify-center shrink-0">
                        <item.icon size={28} className="text-emi-navy" />
                      </div>
                      <div>
                        <h4 className="font-black text-xl text-emi-navy mb-3">{item.title}</h4>
                        <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <footer className="bg-emi-navy text-white py-20 px-6 mt-auto">
                <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-10">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center p-2 overflow-hidden">
                      <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>
                    <div className="text-left">
                      <div className="font-black text-3xl tracking-tighter">EMI BOLSA DE TRABAJO</div>
                      <div className="text-emi-gold font-bold text-sm uppercase tracking-widest">Unidad Académica Santa Cruz, Bolivia</div>
                    </div>
                  </div>
                  
                  <div className="w-full h-px bg-white/10" />
                  
                  <div className="flex flex-col gap-2">
                    <div className="text-white/50 text-sm font-medium">Escuela Militar de Ingeniería "Mcal. Antonio José de Sucre"</div>
                    <div className="text-white/30 text-[10px] font-black uppercase tracking-widest">© 2026 Todos los derechos reservados.</div>
                  </div>
                </div>
              </footer>
            </motion.div>
          )}

          {view === 'register-empresa' && <RegisterEmpresa onBack={() => setView('home')} />}

          {view === 'postulante' && <PostulanteDashboard onBack={() => setView('home')} />}

          {view === 'login' && (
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
                      value={loginData.email}
                      onChange={e => setLoginData({...loginData, email: e.target.value})}
                    />
                  </div>
                  <div className="relative">
                    <LogIn className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="password" 
                      placeholder="Contraseña" 
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emi-navy/10 focus:outline-none font-bold"
                      value={loginData.password}
                      onChange={e => setLoginData({...loginData, password: e.target.value})}
                    />
                  </div>
                  <button onClick={handleLogin} className="w-full py-5 bg-emi-navy text-white font-black rounded-2xl hover:opacity-90 transition-all mt-4 shadow-lg shadow-emi-navy/20">
                    ENTRAR AL SISTEMA
                  </button>
                  <button onClick={() => setView('home')} className="w-full py-4 text-gray-400 font-bold hover:text-emi-navy transition-all">
                    Volver al inicio
                  </button>
                </div>
              </div>
            </div>
          )}

          {view === 'admin' && <AdminDashboard onLogout={handleLogout} />}

          {view === 'empresa-dashboard' && (
            <EmpresaDashboard 
              empresa={user} 
              onLogout={handleLogout} 
              onUpdateEmpresa={(updated) => setUser({ ...user, ...updated })}
            />
          )}
        </AnimatePresence>
      </main>

      <AlertModal 
        isOpen={alertConfig.isOpen} 
        onClose={() => setAlertConfig({ ...alertConfig, isOpen: false })} 
        title={alertConfig.title} 
        message={alertConfig.message} 
        type={alertConfig.type} 
      />
    </div>
  );
}
