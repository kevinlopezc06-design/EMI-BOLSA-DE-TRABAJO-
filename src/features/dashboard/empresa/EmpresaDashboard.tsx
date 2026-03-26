import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Briefcase, 
  GraduationCap, 
  Handshake, 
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
  Globe, 
  MapPin, 
  Phone 
} from 'lucide-react';
import { supabase } from '../../../lib/supabase/client';
import { cn } from '../../../lib/utils';
import { Modal } from '../../../components/shared/Modal';
import { ConfirmModal } from '../../../components/shared/ConfirmModal';
import { CareerSelector } from '../../../components/forms/CareerSelector';
import { Empresa, OfertaLaboral, Pasantia, Convenio, User } from '../../../types/database';

interface EmpresaDashboardProps {
  user: User;
  onShowAlert: (title: string, message: string, type: 'success' | 'error' | 'warning') => void;
}

export const EmpresaDashboard = ({ user, onShowAlert }: EmpresaDashboardProps) => {
  const [activeMenu, setActiveMenu] = useState('profile');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [offers, setOffers] = useState<OfertaLaboral[]>([]);
  const [internships, setInternships] = useState<Pasantia[]>([]);
  const [agreements, setAgreements] = useState<Convenio[]>([]);
  const [companyInfo, setCompanyInfo] = useState<Empresa | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    fetchData();
  }, [activeMenu, user.empresaId]);

  const fetchData = async () => {
    if (!user.empresaId) return;

    try {
      if (activeMenu === 'profile') {
        const { data } = await supabase.from('empresas').select('*').eq('id', user.empresaId).single();
        setCompanyInfo(data);
        setFormData(data || {});
      } else if (activeMenu === 'offers') {
        const { data } = await supabase.from('ofertas_laborales').select('*').eq('empresa_id', user.empresaId).order('created_at', { ascending: false });
        setOffers(data || []);
      } else if (activeMenu === 'internships') {
        const { data } = await supabase.from('pasantias').select('*').eq('empresa_id', user.empresaId).order('created_at', { ascending: false });
        setInternships(data || []);
      } else if (activeMenu === 'agreements') {
        const { data } = await supabase.from('convenios').select('*').eq('empresa_id', user.empresaId).order('created_at', { ascending: false });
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
      setFormData({ empresa_id: user.empresaId, carreras: [] });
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
      if (activeMenu === 'profile') {
        const { error } = await supabase.from('empresas').update(formData).eq('id', user.empresaId);
        if (error) throw error;
        onShowAlert('Éxito', 'Perfil actualizado correctamente', 'success');
        fetchData();
        return;
      }

      let table = '';
      if (activeMenu === 'offers') table = 'ofertas_laborales';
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
      if (activeMenu === 'offers') table = 'ofertas_laborales';
      else if (activeMenu === 'internships') table = 'pasantias';
      else if (activeMenu === 'agreements') table = 'convenios';

      const { error } = await supabase.from(table).delete().eq('id', itemToDelete.id);
      if (error) throw error;

      setIsConfirmOpen(false);
      fetchData();
      onShowAlert('Éxito', 'Registro eliminado correctamente', 'success');
    } catch (error: any) {
      onShowAlert('Error', error.message, 'error');
    }
  };

  const menuItems = [
    { id: 'profile', label: 'Mi Perfil', icon: Building2 },
    { id: 'offers', label: 'Mis Ofertas', icon: Briefcase },
    { id: 'internships', label: 'Mis Pasantías', icon: GraduationCap },
    { id: 'agreements', label: 'Mis Convenios', icon: Handshake },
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
              <Building2 className="text-emi-navy" size={28} />
            </div>
            <div>
              <div className="text-xl font-black tracking-tighter truncate max-w-[180px]">{user.empresaNombre || 'EMPRESA'}</div>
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
            <p className="text-gray-500 font-medium">Gestiona tus publicaciones y mantén tu perfil actualizado.</p>
          </div>
          
          <div className="flex gap-4">
            {activeMenu !== 'profile' && (
              <button 
                onClick={() => handleOpenModal('add')}
                className="flex items-center gap-3 px-8 py-4 bg-emi-navy text-white rounded-2xl font-black hover:scale-105 transition-all shadow-xl shadow-emi-navy/20"
              >
                <Plus size={20} />
                NUEVA PUBLICACIÓN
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
          {activeMenu === 'profile' && companyInfo && (
            <div className="p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Nombre Comercial</label>
                      <input 
                        type="text" 
                        value={formData.nombre_comercial || ''}
                        onChange={(e) => setFormData({ ...formData, nombre_comercial: e.target.value })}
                        className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Razón Social</label>
                      <input 
                        type="text" 
                        value={formData.razon_social || ''}
                        onChange={(e) => setFormData({ ...formData, razon_social: e.target.value })}
                        className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">NIT</label>
                      <input 
                        type="text" 
                        value={formData.nit || ''}
                        readOnly
                        className="w-full p-5 bg-gray-100 border-2 border-transparent rounded-3xl font-bold text-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Sector</label>
                      <input 
                        type="text" 
                        value={formData.sector || ''}
                        onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                        className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Ciudad</label>
                      <input 
                        type="text" 
                        value={formData.ciudad || ''}
                        onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                        className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Dirección</label>
                    <input 
                      type="text" 
                      value={formData.direccion || ''}
                      onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                      className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Teléfono</label>
                      <input 
                        type="text" 
                        value={formData.telefono || ''}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Sitio Web</label>
                      <input 
                        type="text" 
                        value={formData.sitio_web || ''}
                        onChange={(e) => setFormData({ ...formData, sitio_web: e.target.value })}
                        className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                        placeholder="https://..."
                      />
                    </div>
                  </div>

                  <div className="pt-8">
                    <button 
                      onClick={handleSave}
                      className="w-full py-5 bg-emi-navy text-white rounded-3xl font-black hover:scale-[1.02] transition-all shadow-xl shadow-emi-navy/20 uppercase tracking-widest"
                    >
                      ACTUALIZAR PERFIL
                    </button>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="p-8 bg-gray-50 rounded-[40px] border border-gray-100">
                    <h4 className="text-sm font-black text-emi-navy uppercase tracking-widest mb-6">Información de Contacto</h4>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emi-gold shadow-sm">
                          <Users size={20} />
                        </div>
                        <div>
                          <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Responsable</div>
                          <div className="font-bold text-emi-navy">{companyInfo.nombre_contacto}</div>
                          <div className="text-xs text-gray-500">{companyInfo.cargo_contacto}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emi-gold shadow-sm">
                          <Mail size={20} />
                        </div>
                        <div>
                          <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email</div>
                          <div className="font-bold text-emi-navy">{companyInfo.email_contacto}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-emi-gold/5 rounded-[40px] border border-emi-gold/20">
                    <h4 className="text-sm font-black text-emi-navy uppercase tracking-widest mb-4">Estado de Cuenta</h4>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-xs font-black text-emi-navy uppercase tracking-widest">Activo y Verificado</span>
                    </div>
                  </div>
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
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Fecha Publicación</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Fecha Límite</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Archivo</th>
                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {(activeMenu === 'offers' ? offers : activeMenu === 'internships' ? internships : agreements).map((item: any) => (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6 font-black text-emi-navy uppercase tracking-tight">{item.titulo}</td>
                      <td className="px-8 py-6 text-gray-500 font-medium">{new Date(item.created_at).toLocaleDateString()}</td>
                      <td className="px-8 py-6 text-gray-500 font-medium">{new Date(item.fecha_limite || item.fecha_fin).toLocaleDateString()}</td>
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
                  {(activeMenu === 'offers' ? offers : activeMenu === 'internships' ? internships : agreements).length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-8 py-20 text-center">
                        <div className="max-w-xs mx-auto">
                          <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mx-auto mb-6">
                            <Search size={32} />
                          </div>
                          <p className="text-gray-400 font-black uppercase tracking-widest text-xs">No tienes publicaciones en esta sección</p>
                        </div>
                      </td>
                    </tr>
                  )}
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
        title={`${modalMode === 'add' ? 'Nueva' : 'Editar'} ${menuItems.find(m => m.id === activeMenu)?.label}`}
      >
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Título</label>
              <input 
                type="text" 
                value={formData.titulo || ''}
                onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                placeholder="Ej: Desarrollador Full Stack Jr."
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Fecha Límite</label>
              <input 
                type="date" 
                value={formData.fecha_limite || formData.fecha_fin || ''}
                onChange={(e) => setFormData({ ...formData, [activeMenu === 'agreements' ? 'fecha_fin' : 'fecha_limite']: e.target.value })}
                className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Descripción Detallada</label>
            <textarea 
              value={formData.descripcion || ''}
              onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
              className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold min-h-[120px]"
              placeholder="Describe las funciones y el perfil buscado..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Requisitos</label>
            <textarea 
              value={formData.requisitos || ''}
              onChange={(e) => setFormData({ ...formData, requisitos: e.target.value })}
              className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold min-h-[100px]"
              placeholder="Lista los requisitos técnicos y habilidades..."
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
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Ubicación / Modalidad</label>
              <input 
                type="text" 
                value={formData.ubicacion || ''}
                onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                className="w-full p-5 bg-gray-50 border-2 border-transparent focus:border-emi-gold rounded-3xl outline-none transition-all font-bold"
                placeholder="Ej: La Paz - Híbrido"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Documento PDF (Opcional)</label>
              <div className="relative">
                <input 
                  type="file" 
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="pdf-upload-empresa"
                />
                <label 
                  htmlFor="pdf-upload-empresa"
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
              PUBLICAR AHORA
            </button>
          </div>
        </div>
      </Modal>

      <ConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDelete}
        title="¿Eliminar Publicación?"
        message="Esta acción no se puede deshacer. La publicación será eliminada permanentemente."
      />
    </div>
  );
};
