import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Briefcase, 
  GraduationCap, 
  Handshake, 
  Bell, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  FileText, 
  Trash2, 
  Edit, 
  ExternalLink, 
  Download, 
  Upload, 
  Menu, 
  X, 
  ChevronRight, 
  LayoutDashboard, 
  Users, 
  Settings, 
  LogOut, 
  Mail, 
  Key, 
  Copy, 
  Check,
  ShieldCheck
} from 'lucide-react';
import { supabase } from '../../../lib/supabase/client';
import { cn } from '../../../lib/utils';
import { Modal } from '../../../components/shared/Modal';
import { ConfirmModal } from '../../../components/shared/ConfirmModal';
import { CareerSelector } from '../../../components/forms/CareerSelector';
import { Empresa, OfertaLaboral, Pasantia, Convenio, Notification } from '../../../types/database';

interface AdminDashboardProps {
  onShowAlert: (title: string, message: string, type: 'success' | 'error' | 'warning') => void;
}

export const AdminDashboard = ({ onShowAlert }: AdminDashboardProps) => {
  const [activeMenu, setActiveMenu] = useState('notifications');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [pendingCompanies, setPendingCompanies] = useState<Empresa[]>([]);
  const [allCompanies, setAllCompanies] = useState<Empresa[]>([]);
  const [offers, setOffers] = useState<OfertaLaboral[]>([]);
  const [internships, setInternships] = useState<Pasantia[]>([]);
  const [agreements, setAgreements] = useState<Convenio[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});
  const [isCredentialsModalOpen, setIsCredentialsModalOpen] = useState(false);
  const [generatedCredentials, setGeneratedCredentials] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeMenu]);

  const fetchData = async () => {
    try {
      if (activeMenu === 'notifications') {
        const { data } = await supabase.from('notifications').select('*').order('created_at', { ascending: false });
        setNotifications(data || []);
      } else if (activeMenu === 'companies') {
        const { data: pending } = await supabase.from('empresas').select('*').eq('status', 'pendiente');
        const { data: all } = await supabase.from('empresas').select('*').neq('status', 'pendiente');
        setPendingCompanies(pending || []);
        setAllCompanies(all || []);
      } else if (activeMenu === 'offers') {
        const { data } = await supabase.from('ofertas_laborales').select('*, empresas(nombre_comercial)').order('created_at', { ascending: false });
        setOffers(data || []);
      } else if (activeMenu === 'internships') {
        const { data } = await supabase.from('pasantias').select('*, empresas(nombre_comercial)').order('created_at', { ascending: false });
        setInternships(data || []);
      } else if (activeMenu === 'agreements') {
        const { data } = await supabase.from('convenios').select('*, empresas(nombre_comercial)').order('created_at', { ascending: false });
        setAgreements(data || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleOpenModal = (mode: 'add' | 'edit', item: any = null) => {
    setModalMode(mode);
    setSelectedItem(item);
    if (mode === 'edit' && item) {
      setFormData(item);
    } else {
      const initialData: any = {};
      if (activeMenu === 'notifications') initialData.type = 'info';
      if (['offers', 'internships'].includes(activeMenu)) initialData.carreras = [];
      setFormData(initialData);
    }
    setIsModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        onShowAlert('Error', 'Solo se permiten archivos PDF', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, pdf_url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    try {
      let table = '';
      if (activeMenu === 'notifications') table = 'notifications';
      else if (activeMenu === 'offers') table = 'ofertas_laborales';
      else if (activeMenu === 'internships') table = 'pasantias';
      else if (activeMenu === 'agreements') table = 'convenios';

      if (modalMode === 'add') {
        const { error } = await supabase.from(table).insert([formData]);
        if (error) throw error;
      } else {
        const { error } = await supabase.from(table).update(formData).eq('id', selectedItem.id);
        if (error) throw error;
      }

      setIsModalOpen(false);
      fetchData();
      onShowAlert('Éxito', `Registro ${modalMode === 'add' ? 'creado' : 'actualizado'} correctamente`, 'success');
    } catch (error: any) {
      onShowAlert('Error', error.message, 'error');
    }
  };

  const handleDelete = async () => {
    try {
      let table = '';
      if (activeMenu === 'notifications') table = 'notifications';
      else if (activeMenu === 'offers') table = 'ofertas_laborales';
      else if (activeMenu === 'internships') table = 'pasantias';
      else if (activeMenu === 'agreements') table = 'convenios';
      else if (activeMenu === 'companies') table = 'empresas';

      const { error } = await supabase.from(table).delete().eq('id', itemToDelete.id);
      if (error) throw error;

      setIsConfirmOpen(false);
      fetchData();
      onShowAlert('Éxito', 'Registro eliminado correctamente', 'success');
    } catch (error: any) {
      onShowAlert('Error', error.message, 'error');
    }
  };

  const generateCredentials = async (company: Empresa) => {
    const email = `${company.nombre_comercial.toLowerCase().replace(/\s+/g, '')}@emi.bo`;
    const password = Math.random().toString(36).slice(-8);

    try {
      const { error } = await supabase
        .from('empresas')
        .update({ 
          status: 'aprobado',
          email_login: email,
          password_login: password
        })
        .eq('id', company.id);

      if (error) throw error;

      setGeneratedCredentials({ email, password, company: company.nombre_comercial });
      setIsCredentialsModalOpen(true);
      fetchData();
    } catch (error: any) {
      onShowAlert('Error', error.message, 'error');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const menuItems = [
    { id: 'notifications', label: 'Notificaciones', icon: Bell },
    { id: 'companies', label: 'Empresas', icon: Building2 },
    { id: 'offers', label: 'Ofertas Laborales', icon: Briefcase },
    { id: 'internships', label: 'Pasantías', icon: GraduationCap },
    { id: 'agreements', label: 'Convenios', icon: Handshake },
  ];

  return (
    <div className="flex min-h-screen bg-emi-cream">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 320 : 0, opacity: isSidebarOpen ? 1 : 0 }}
        className="bg-emi-navy text-white overflow-hidden fixed lg:relative z-50 h-full"
      >
        <div className="p-8 w-[320px]">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-emi-gold rounded-2xl flex items-center justify-center">
              <ShieldCheck className="text-emi-navy" size={28} />
            </div>
            <div>
              <div className="text-xl font-black tracking-tighter">ADMIN PANEL</div>
              <div className="text-emi-gold text-[10px] font-black uppercase tracking-widest">EMI BOLIVIA</div>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={cn(
                  "w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-sm transition-all uppercase tracking-widest",
                  activeMenu === item.id 
                    ? "bg-emi-gold text-emi-navy shadow-lg shadow-emi-gold/20" 
                    : "text-white/50 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-12 overflow-x-hidden">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl lg:text-6xl font-black text-emi-navy uppercase tracking-tighter leading-none mb-2">
              {menuItems.find(m => m.id === activeMenu)?.label}
            </h1>
            <p className="text-gray-500 font-medium">Gestión administrativa del sistema de bolsa de trabajo.</p>
          </div>
          
          <div className="flex gap-4">
            {activeMenu !== 'companies' && (
              <button 
                onClick={() => handleOpenModal('add')}
                className="flex items-center gap-3 px-8 py-4 bg-emi-navy text-white rounded-2xl font-black hover:scale-105 transition-all shadow-xl shadow-emi-navy/20"
              >
                <Plus size={20} />
                NUEVO REGISTRO
              </button>
            )}
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-4 bg-white text-emi-navy rounded-2xl border border-gray-100 hover:bg-gray-50 transition-all lg:hidden"
            >
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="bg-white rounded-[40px] shadow-2xl shadow-emi-navy/5 border border-gray-100 overflow-hidden">
          {activeMenu === 'notifications' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Tipo</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Título</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Fecha</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {notifications.map((notif) => (
                    <tr key={notif.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                          notif.type === 'info' ? "bg-blue-50 text-blue-600" :
                          notif.type === 'warning' ? "bg-orange-50 text-orange-600" :
                          "bg-green-50 text-green-600"
                        )}>
                          {notif.type}
                        </span>
                      </td>
                      <td className="px-8 py-6 font-black text-emi-navy uppercase tracking-tight">{notif.title}</td>
                      <td className="px-8 py-6 text-gray-500 font-medium">{new Date(notif.created_at).toLocaleDateString()}</td>
                      <td className="px-8 py-6">
                        <div className="flex gap-2">
                          <button onClick={() => handleOpenModal('edit', notif)} className="p-2 text-gray-400 hover:text-emi-navy transition-colors"><Edit size={18} /></button>
                          <button onClick={() => { setItemToDelete(notif); setIsConfirmOpen(true); }} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeMenu === 'companies' && (
            <div className="p-8">
              <div className="mb-12">
                <h3 className="text-xl font-black text-emi-navy uppercase tracking-widest mb-6 flex items-center gap-3">
                  <Clock className="text-emi-gold" />
                  Solicitudes Pendientes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {pendingCompanies.map((company) => (
                    <motion.div 
                      key={company.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-8 bg-gray-50 rounded-[32px] border border-gray-100"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h4 className="text-2xl font-black text-emi-navy uppercase tracking-tight mb-1">{company.nombre_comercial}</h4>
                          <p className="text-gray-500 font-medium">{company.sector} • {company.ciudad}</p>
                        </div>
                        <span className="px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-[10px] font-black uppercase tracking-widest">Pendiente</span>
                      </div>
                      <div className="space-y-3 mb-8 text-sm font-medium text-gray-600">
                        <p><strong>NIT:</strong> {company.nit}</p>
                        <p><strong>Contacto:</strong> {company.nombre_contacto} ({company.cargo_contacto})</p>
                        <p><strong>Email:</strong> {company.email_contacto}</p>
                      </div>
                      <div className="flex gap-4">
                        <button 
                          onClick={() => generateCredentials(company)}
                          className="flex-1 py-4 bg-emi-navy text-white rounded-2xl font-black text-xs hover:bg-emi-navy/90 transition-all shadow-lg shadow-emi-navy/10"
                        >
                          APROBAR Y GENERAR ACCESO
                        </button>
                        <button 
                          onClick={() => { setItemToDelete(company); setIsConfirmOpen(true); }}
                          className="px-6 py-4 bg-red-50 text-red-600 rounded-2xl font-black text-xs hover:bg-red-100 transition-all"
                        >
                          RECHAZAR
                        </button>
                      </div>
                    </motion.div>
                  ))}
                  {pendingCompanies.length === 0 && (
                    <div className="col-span-2 py-12 text-center bg-gray-50 rounded-[32px] border-2 border-dashed border-gray-200">
                      <p className="text-gray-400 font-black uppercase tracking-widest">No hay solicitudes pendientes</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-black text-emi-navy uppercase tracking-widest mb-6 flex items-center gap-3">
                  <Building2 className="text-emi-gold" />
                  Empresas Registradas
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100">
                        <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Empresa</th>
                        <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Sector</th>
                        <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Estado</th>
                        <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {allCompanies.map((company) => (
                        <tr key={company.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-8 py-6">
                            <div className="font-black text-emi-navy uppercase tracking-tight">{company.nombre_comercial}</div>
                            <div className="text-xs text-gray-400 font-medium">{company.email_contacto}</div>
                          </td>
                          <td className="px-8 py-6 text-gray-500 font-medium uppercase text-xs">{company.sector}</td>
                          <td className="px-8 py-6">
                            <span className={cn(
                              "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                              company.status === 'aprobado' ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                            )}>
                              {company.status}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            <button onClick={() => { setItemToDelete(company); setIsConfirmOpen(true); }} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {['offers', 'internships', 'agreements'].includes(activeMenu) && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Título</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Empresa</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Fecha</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Archivo</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {(activeMenu === 'offers' ? offers : activeMenu === 'internships' ? internships : agreements).map((item: any) => (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6 font-black text-emi-navy uppercase tracking-tight">{item.titulo}</td>
                      <td className="px-8 py-6 text-gray-500 font-medium uppercase text-xs">{item.empresas?.nombre_comercial}</td>
                      <td className="px-8 py-6 text-gray-500 font-medium">{new Date(item.created_at).toLocaleDateString()}</td>
                      <td className="px-8 py-6">
                        {item.pdf_url ? (
                          <a href={item.pdf_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-emi-gold hover:text-emi-navy transition-colors font-black text-[10px] uppercase tracking-widest">
                            <FileText size={16} />
                            VER PDF
                          </a>
                        ) : <span className="text-gray-300 text-[10px] font-black uppercase tracking-widest">SIN ARCHIVO</span>}
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex gap-2">
                          <button onClick={() => handleOpenModal('edit', item)} className="p-2 text-gray-400 hover:text-emi-navy transition-colors"><Edit size={18} /></button>
                          <button onClick={() => { setItemToDelete(item); setIsConfirmOpen(true); }} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Modal Form */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={`${modalMode === 'add' ? 'Nuevo' : 'Editar'} ${menuItems.find(m => m.id === activeMenu)?.label}`}
      >
        <div className="space-y-8">
          {activeMenu === 'notifications' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Título</label>
                  <input 
                    type="text" 
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                    placeholder="Ej: Nueva convocatoria de pasantías"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Tipo</label>
                  <select 
                    value={formData.type || 'info'}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold appearance-none"
                  >
                    <option value="info">Información</option>
                    <option value="warning">Advertencia</option>
                    <option value="success">Éxito</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Contenido</label>
                <textarea 
                  value={formData.content || ''}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold min-h-[150px]"
                  placeholder="Escribe el mensaje de la notificación..."
                />
              </div>
            </>
          )}

          {['offers', 'internships', 'agreements'].includes(activeMenu) && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Título</label>
                  <input 
                    type="text" 
                    value={formData.titulo || ''}
                    onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                    className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Empresa (ID)</label>
                  <input 
                    type="text" 
                    value={formData.empresa_id || ''}
                    onChange={(e) => setFormData({ ...formData, empresa_id: e.target.value })}
                    className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                    placeholder="UUID de la empresa"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Descripción</label>
                <textarea 
                  value={formData.descripcion || ''}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold min-h-[120px]"
                />
              </div>

              {activeMenu !== 'agreements' && (
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Carreras Destinadas</label>
                  <CareerSelector 
                    selected={formData.carreras || []}
                    onChange={(carreras) => setFormData({ ...formData, carreras })}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Fecha Límite / Fin</label>
                  <input 
                    type="date" 
                    value={formData.fecha_limite || formData.fecha_fin || ''}
                    onChange={(e) => setFormData({ ...formData, [activeMenu === 'agreements' ? 'fecha_fin' : 'fecha_limite']: e.target.value })}
                    className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Documento PDF</label>
                  <div className="relative">
                    <input 
                      type="file" 
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="hidden"
                      id="pdf-upload"
                    />
                    <label 
                      htmlFor="pdf-upload"
                      className="flex items-center justify-center gap-3 w-full p-5 bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl cursor-pointer hover:border-emi-gold hover:bg-emi-gold/5 transition-all group"
                    >
                      <Upload className="text-gray-400 group-hover:text-emi-gold transition-colors" />
                      <span className="text-sm font-black text-gray-400 group-hover:text-emi-navy uppercase tracking-widest">
                        {formData.pdf_url ? 'ARCHIVO CARGADO' : 'SUBIR PDF'}
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="pt-8 flex gap-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="flex-1 py-5 bg-gray-100 text-gray-600 rounded-3xl font-black hover:bg-gray-200 transition-all uppercase tracking-widest"
            >
              CANCELAR
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-5 bg-emi-navy text-white rounded-3xl font-black hover:scale-[1.02] transition-all shadow-xl shadow-emi-navy/20 uppercase tracking-widest"
            >
              GUARDAR CAMBIOS
            </button>
          </div>
        </div>
      </Modal>

      {/* Credentials Modal */}
      <Modal
        isOpen={isCredentialsModalOpen}
        onClose={() => setIsCredentialsModalOpen(false)}
        title="Credenciales Generadas"
        maxWidth="max-w-md"
      >
        <div className="space-y-8">
          <div className="p-8 bg-green-50 rounded-[40px] border border-green-100 text-center">
            <CheckCircle2 className="text-green-500 mx-auto mb-6" size={64} />
            <h4 className="text-2xl font-black text-emi-navy uppercase tracking-tight mb-2">¡Empresa Aprobada!</h4>
            <p className="text-gray-600 font-medium">Se han generado las siguientes credenciales para {generatedCredentials?.company}:</p>
          </div>

          <div className="space-y-4">
            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 relative group">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Email de Acceso</label>
              <div className="flex items-center justify-between">
                <span className="font-black text-emi-navy tracking-tight">{generatedCredentials?.email}</span>
                <button 
                  onClick={() => copyToClipboard(generatedCredentials?.email)}
                  className="p-2 hover:bg-emi-gold/20 rounded-xl transition-colors text-emi-gold"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>

            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 relative group">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Contraseña Temporal</label>
              <div className="flex items-center justify-between">
                <span className="font-black text-emi-navy tracking-tight">{generatedCredentials?.password}</span>
                <button 
                  onClick={() => copyToClipboard(generatedCredentials?.password)}
                  className="p-2 hover:bg-emi-gold/20 rounded-xl transition-colors text-emi-gold"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100">
            <p className="text-xs text-orange-700 font-bold leading-relaxed">
              <strong>IMPORTANTE:</strong> Asegúrate de copiar estas credenciales ahora. Por seguridad, no se volverán a mostrar de esta forma.
            </p>
          </div>

          <button
            onClick={() => setIsCredentialsModalOpen(false)}
            className="w-full py-5 bg-emi-navy text-white rounded-3xl font-black hover:scale-[1.02] transition-all shadow-xl shadow-emi-navy/20 uppercase tracking-widest"
          >
            ENTENDIDO
          </button>
        </div>
      </Modal>

      <ConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDelete}
        title="¿Eliminar Registro?"
        message="Esta acción no se puede deshacer. El registro será eliminado permanentemente del sistema."
      />
    </div>
  );
};
