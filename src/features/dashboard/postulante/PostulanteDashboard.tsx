import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Briefcase, 
  GraduationCap, 
  Handshake, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  FileText, 
  ChevronRight, 
  ArrowRight, 
  Globe, 
  X 
} from 'lucide-react';
import { supabase } from '../../../lib/supabase/client';
import { cn } from '../../../lib/utils';
import { OfertaLaboral, Pasantia, Convenio } from '../../../types/database';

const CAREERS = [
  'Ingeniería de Sistemas',
  'Ingeniería Civil',
  'Ingeniería Industrial',
  'Ingeniería Comercial',
  'Ingeniería Mecatrónica',
  'Ingeniería Petrolera',
  'Ingeniería Ambiental',
  'Ingeniería Electrónica'
];

export const PostulanteDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('offers');
  const [items, setItems] = useState<any[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, [activeMenu, selectedCareer]);

  const fetchItems = async () => {
    setIsLoading(true);
    try {
      let table = '';
      if (activeMenu === 'offers') table = 'ofertas_laborales';
      else if (activeMenu === 'internships') table = 'pasantias';
      else if (activeMenu === 'agreements') table = 'convenios';

      let query = supabase.from(table).select('*, empresas(nombre_comercial, sector, ciudad, sitio_web)');
      
      if (selectedCareer && activeMenu !== 'agreements') {
        query = query.contains('carreras', [selectedCareer]);
      }

      const { data } = await query.order('created_at', { ascending: false });
      setItems(data || []);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredItems = items.filter(item => 
    item.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.empresas?.nombre_comercial.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const menuItems = [
    { id: 'offers', label: 'Ofertas Laborales', icon: Briefcase },
    { id: 'internships', label: 'Pasantías', icon: GraduationCap },
    { id: 'agreements', label: 'Convenios', icon: Handshake },
  ];

  return (
    <div className="min-h-screen bg-emi-cream pt-10">
      <div className="container mx-auto px-6 lg:px-20 pb-20">
        {/* Header Section */}
        <header className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emi-gold/20 rounded-full mb-6 border border-emi-gold/30">
                <span className="w-2 h-2 bg-emi-gold rounded-full" />
                <span className="text-emi-gold text-[10px] font-black uppercase tracking-widest">Portal del Postulante</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-emi-navy uppercase tracking-tighter leading-none mb-6">
                TU PRÓXIMO <br />
                <span className="text-emi-gold">DESAFÍO</span> ESTÁ AQUÍ
              </h1>
              <p className="text-gray-500 font-medium text-lg">Explora las mejores oportunidades laborales y académicas diseñadas para la comunidad EMI.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-80">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Buscar por cargo o empresa..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-white rounded-3xl border-2 border-transparent focus:border-emi-gold outline-none transition-all font-bold shadow-xl shadow-emi-navy/5"
                />
              </div>
              <button className="p-5 bg-white text-emi-navy rounded-3xl border-2 border-transparent hover:border-emi-gold transition-all shadow-xl shadow-emi-navy/5">
                <Filter size={24} />
              </button>
            </div>
          </motion.div>
        </header>

        {/* Navigation & Filters */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:w-80 space-y-10">
            <div>
              <h3 className="text-xs font-black text-emi-navy uppercase tracking-widest mb-6">Categorías</h3>
              <div className="space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveMenu(item.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-6 py-4 rounded-2xl font-black text-sm transition-all uppercase tracking-widest group",
                      activeMenu === item.id 
                        ? "bg-emi-navy text-white shadow-xl shadow-emi-navy/20" 
                        : "bg-white text-gray-400 hover:bg-gray-50 hover:text-emi-navy"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <item.icon size={18} />
                      {item.label}
                    </div>
                    <ChevronRight size={16} className={cn("transition-transform", activeMenu === item.id ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0")} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-black text-emi-navy uppercase tracking-widest">Filtrar por Carrera</h3>
                {selectedCareer && (
                  <button 
                    onClick={() => setSelectedCareer(null)}
                    className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline"
                  >
                    Limpiar
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {CAREERS.map((career) => (
                  <button
                    key={career}
                    onClick={() => setSelectedCareer(career)}
                    className={cn(
                      "w-full text-left px-6 py-4 rounded-2xl font-bold text-xs transition-all border-2",
                      selectedCareer === career 
                        ? "border-emi-gold bg-emi-gold/5 text-emi-navy" 
                        : "border-transparent bg-white text-gray-400 hover:border-gray-100 hover:text-emi-navy"
                    )}
                  >
                    {career}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Items Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 4, 5, 6].map(i => (
                  <div key={i} className="h-80 bg-white/50 animate-pulse rounded-[40px]" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-white p-8 rounded-[40px] border border-gray-100 hover:border-emi-gold transition-all hover:shadow-2xl hover:shadow-emi-gold/10 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emi-gold/5 rounded-bl-[100px] -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                    
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-8">
                        <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-emi-navy group-hover:bg-emi-gold group-hover:text-emi-navy transition-colors">
                          {activeMenu === 'offers' ? <Briefcase size={28} /> : 
                           activeMenu === 'internships' ? <GraduationCap size={28} /> : 
                           <Handshake size={28} />}
                        </div>
                        <span className="px-4 py-1 bg-emi-cream text-emi-navy rounded-full text-[10px] font-black uppercase tracking-widest border border-gray-100">
                          {activeMenu === 'offers' ? item.tipo_contrato : 
                           activeMenu === 'internships' ? 'Pasantía' : 
                           item.tipo_convenio}
                        </span>
                      </div>

                      <h3 className="text-2xl font-black text-emi-navy uppercase tracking-tight mb-2 group-hover:text-emi-gold transition-colors">{item.titulo}</h3>
                      <div className="flex items-center gap-2 text-gray-400 font-bold text-sm mb-6 uppercase tracking-wide">
                        <Building2 size={16} />
                        {item.empresas?.nombre_comercial}
                      </div>

                      <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-gray-500 text-xs font-medium">
                          <MapPin size={14} className="text-emi-gold" />
                          {item.ubicacion || item.empresas?.ciudad}
                        </div>
                        <div className="flex items-center gap-3 text-gray-500 text-xs font-medium">
                          <Calendar size={14} className="text-emi-gold" />
                          Límite: {new Date(item.fecha_limite || item.fecha_fin).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-8">
                        {item.carreras?.slice(0, 2).map((c: string) => (
                          <span key={c} className="px-3 py-1 bg-gray-50 text-gray-400 rounded-lg text-[9px] font-black uppercase tracking-widest">
                            {c}
                          </span>
                        ))}
                        {item.carreras?.length > 2 && (
                          <span className="px-3 py-1 bg-gray-50 text-gray-400 rounded-lg text-[9px] font-black uppercase tracking-widest">
                            +{item.carreras.length - 2}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-3">
                        <button className="flex-1 py-4 bg-emi-navy text-white rounded-2xl font-black text-xs hover:bg-emi-navy/90 transition-all flex items-center justify-center gap-2">
                          VER DETALLES
                          <ArrowRight size={16} />
                        </button>
                        {item.pdf_url && (
                          <a 
                            href={item.pdf_url} 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:bg-emi-gold hover:text-emi-navy transition-all"
                          >
                            <FileText size={20} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}

                {filteredItems.length === 0 && (
                  <div className="col-span-2 py-32 text-center bg-white rounded-[40px] border-2 border-dashed border-gray-100">
                    <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-300 mx-auto mb-8">
                      <Search size={40} />
                    </div>
                    <h3 className="text-2xl font-black text-emi-navy uppercase tracking-tight mb-2">No se encontraron resultados</h3>
                    <p className="text-gray-400 font-medium">Intenta ajustando los filtros o la búsqueda.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
