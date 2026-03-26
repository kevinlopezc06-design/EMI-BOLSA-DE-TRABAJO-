import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Building2, 
  Briefcase, 
  GraduationCap, 
  Handshake, 
  LogOut, 
  Menu, 
  Plus, 
  Edit, 
  Trash2, 
  FileText, 
  FileUp, 
  LogIn, 
  RefreshCw, 
  X 
} from 'lucide-react';
import { supabase } from '../../../lib/supabase/client';
import { cn } from '../../../lib/utils';
import { Empresa, OfertaLaboral, Pasantia, Convenio } from '../../../features/ofertas/types/oferta';
import { CareerSelector } from '../../../componentes/molecula/career-selector';
import { Modal, ConfirmModal, AlertModal } from '../../../componentes/organismo/modal_confirmacion';

const EMI_LOGO_URL = 'data:image/png;base64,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';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard = ({ onLogout }: AdminDashboardProps) => {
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
        const { data } = await supabase.from('empresas').select('*').eq('status', 'pendiente').order('created_at', { ascending: false });
        if (data) setPendingCompanies(data);
      } else if (activeMenu === 'Empresas') {
        const { data } = await supabase.from('empresas').select('*').order('empresa_nombre', { ascending: true });
        if (data) setAllCompanies(data);
      } else if (activeMenu === 'Ofertas Laborales') {
        const { data } = await supabase.from('ofertas_laborales').select('*').order('created_at', { ascending: false });
        if (data) setOfertas(data);
      } else if (activeMenu === 'Pasantías') {
        const { data } = await supabase.from('pasantias').select('*').order('created_at', { ascending: false });
        if (data) setPasantias(data);
      } else if (activeMenu === 'Convenios') {
        const { data } = await supabase.from('convenios').select('*').order('created_at', { ascending: false });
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
        const { error } = await supabase.from(table).insert([dataToSave]);
        if (error) throw error;
      } else {
        const { error } = await supabase.from(table).update(dataToSave).eq('id', id || editingItem.id);
        if (error) throw error;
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
    
    await supabase.from('empresas').update({ 
      status: 'activo',
      email: email,
      password: pass
    }).eq('id', company.id);
    fetchData();
  };

  const handleDelete = async (table: string, id: string) => {
    setConfirmConfig({
      isOpen: true,
      title: 'Confirmar Eliminación',
      message: '¿Está seguro de eliminar este registro? Esta acción no se puede deshacer.',
      onConfirm: async () => {
        try {
          const { error } = await supabase.from(table).delete().eq('id', id);
          if (error) throw error;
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

export default AdminDashboard;
