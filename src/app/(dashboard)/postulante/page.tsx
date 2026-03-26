import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  GraduationCap, 
  Handshake, 
  Home as HomeIcon, 
  ArrowLeft, 
  X, 
  Menu, 
  Search, 
  Filter, 
  ChevronRight, 
  FileText 
} from 'lucide-react';
import { supabase } from '../../../lib/supabase/client';
import { cn } from '../../../lib/utils';
import { CARRERAS } from '../../../constants';

const EMI_LOGO_URL = 'data:image/png;base64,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}
28: 
29: interface PostulanteDashboardProps {
30:   onBack: () => void;
31: }
32: 
33: export const PostulanteDashboard = ({ onBack }: PostulanteDashboardProps) => {
34:   const [activeMenu, setActiveMenu] = useState('Inicio');
35:   const [careerFilter, setCareerFilter] = useState<string>('TODAS');
36:   const [items, setItems] = useState<any[]>([]);
37:   const [loading, setLoading] = useState(false);
38:   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
39: 
40:   useEffect(() => {
41:     if (activeMenu !== 'Inicio') {
42:       fetchItems();
43:     }
44:   }, [activeMenu, careerFilter]);
45: 
46:   const fetchItems = async () => {
47:     setLoading(true);
48:     let table = '';
49:     if (activeMenu === 'Ofertas Laborales') table = 'ofertas_laborales';
50:     else if (activeMenu === 'Pasantías') table = 'pasantias';
51:     else if (activeMenu === 'Convenios') table = 'convenios';
52: 
53:     if (!table) {
54:       setLoading(false);
55:       return;
56:     }
57: 
58:     let query = supabase.from(table).select('*');
59:     
60:     // Server-side career filtering for better performance
61:     if (careerFilter !== 'TODAS') {
62:       if (table === 'ofertas_laborales' || table === 'pasantias') {
63:         query = query.contains('carreras', [careerFilter]);
64:       }
65:     }
66:     
67:     const { data, error } = await query.order('created_at', { ascending: false });
68:     
69:     if (error) {
70:       console.error('Error fetching items:', error);
71:       setItems([]);
72:     } else {
73:       setItems(data || []);
74:     }
75:     setLoading(false);
76:   };
77: 
78:   return (
79:     <div className="flex h-screen bg-emi-cream overflow-hidden relative">
80:       {/* Mobile Sidebar Overlay */}
81:       <AnimatePresence>
82:         {isMobileMenuOpen && (
83:           <motion.div 
84:             initial={{ opacity: 0 }}
85:             animate={{ opacity: 1 }}
86:             exit={{ opacity: 0 }}
87:             onClick={() => setIsMobileMenuOpen(false)}
88:             className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
89:           />
90:         )}
91:       </AnimatePresence>
92: 
93:       <aside className={cn(
94:         "fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-emi-navy to-sky-600 text-white flex flex-col shrink-0 shadow-2xl z-50 transition-transform duration-300 lg:relative lg:translate-x-0",
95:         isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
96:       )}>
97:         <div className="p-8">
98:           <div className="flex items-center justify-between mb-10">
99:             <div className="flex items-center gap-3">
100:               <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg overflow-hidden">
101:                 <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
102:               </div>
103:               <div className="leading-tight">
104:                 <div className="font-bold text-lg tracking-tighter">BOLSA</div>
105:                 <div className="text-[10px] text-emi-gold font-black uppercase tracking-widest">POSTULANTE</div>
106:               </div>
107:             </div>
108:             <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-white/70 hover:text-white">
109:               <X size={24} />
110:             </button>
111:           </div>
112: 
113:           <nav className="space-y-2">
114:             {[
115:               { name: 'Inicio', icon: HomeIcon },
116:               { name: 'Ofertas Laborales', icon: Briefcase },
117:               { name: 'Pasantías', icon: GraduationCap },
118:               { name: 'Convenios', icon: Handshake },
119:             ].map((item) => (
120:               <button
121:                 key={item.name}
122:                 onClick={() => {
123:                   setActiveMenu(item.name);
124:                   setIsMobileMenuOpen(false);
125:                 }}
126:                 className={cn(
127:                   "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-bold",
128:                   activeMenu === item.name 
129:                     ? "bg-emi-gold text-emi-navy" 
130:                     : "hover:bg-white/10 text-white/70 hover:text-white"
131:                 )}
132:               >
133:                 <item.icon size={20} />
134:                 <span>{item.name}</span>
135:               </button>
136:             ))}
137:           </nav>
138:         </div>
139: 
140:         <div className="mt-auto p-8">
141:           <button 
142:             onClick={onBack}
143:             className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition-all font-bold"
144:           >
145:             <ArrowLeft size={20} />
146:             <span>Regresar página inicial</span>
147:           </button>
148:         </div>
149:       </aside>
150: 
151:       <main className="flex-1 overflow-y-auto bg-white">
152:         <header className="px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-gray-100 sticky top-0 bg-white z-10 gap-4">
153:           <div className="flex items-center gap-4 w-full sm:w-auto">
154:             <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-emi-navy">
155:               <Menu size={24} />
156:             </button>
157:             <div className="relative w-full max-w-md">
158:               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
159:               <input 
160:                 type="text" 
161:                 placeholder="Buscar en el sistema..." 
162:                 className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emi-navy/10 focus:outline-none text-sm"
163:               />
164:             </div>
165:           </div>
166:           {activeMenu !== 'Inicio' && (
167:             <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
168:               <Filter size={18} className="text-gray-400 shrink-0" />
169:               <select 
170:                 value={careerFilter}
171:                 onChange={(e) => setCareerFilter(e.target.value)}
172:                 className="bg-gray-50 border-none rounded-xl px-4 py-2 text-sm font-bold text-emi-navy focus:outline-none whitespace-nowrap"
173:               >
174:                 <option value="TODAS">TODAS LAS CARRERAS</option>
175:                 {CARRERAS.map(c => <option key={c} value={c}>{c}</option>)}
176:               </select>
177:             </div>
178:           )}
179:         </header>
180: 
181:         <div className="p-10">
182:           {activeMenu === 'Inicio' ? (
183:             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
184:               <h2 className="text-4xl font-black text-emi-navy mb-2">Bienvenido, Postulante</h2>
185:               <p className="text-gray-500 text-lg mb-12">Explora oportunidades laborales y pasantías exclusivas para la comunidad EMI.</p>
186:               
187:               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
188:                 {[
189:                   { name: 'Ofertas Laborales', icon: Briefcase, color: 'bg-blue-600', btn: 'EXPLORAR AHORA' },
190:                   { name: 'Pasantías', icon: GraduationCap, color: 'bg-emi-orange', btn: 'EXPLORAR AHORA' },
191:                   { name: 'Convenios', icon: Handshake, color: 'bg-green-600', btn: 'VER CONVENIOS' },
192:                 ].map((card) => (
193:                   <motion.div 
194:                     key={card.name}
195:                     whileHover={{ y: -5 }}
196:                     onClick={() => setActiveMenu(card.name)}
197:                     className="bg-white p-8 rounded-3xl border border-gray-100 card-shadow flex flex-col cursor-pointer"
198:                   >
199:                     <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", card.color + "/10")}>
200:                       <card.icon size={28} className={card.color.replace('bg-', 'text-')} />
201:                     </div>
202:                     <h3 className="text-xl font-bold mb-3">{card.name}</h3>
203:                     <p className="text-gray-500 text-sm mb-8 flex-1">Accede a la información más reciente sobre {card.name.toLowerCase()} en la EMI.</p>
204:                     <button className={cn("w-full py-3 text-white rounded-xl font-bold transition-all", card.color)}>
205:                       {card.btn}
206:                     </button>
207:                   </motion.div>
208:                 ))}
209:               </div>
210:             </motion.div>
211:           ) : (
212:             <div className="space-y-6">
213:               <div className="flex items-center justify-between">
214:                 <h2 className="text-3xl font-black text-emi-navy uppercase">{activeMenu}</h2>
215:                 <button onClick={() => setActiveMenu('Inicio')} className="text-gray-400 font-bold flex items-center gap-1"><ArrowLeft size={16} /> Volver</button>
216:               </div>
217: 
218:               {loading ? (
219:                 <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-emi-navy border-t-transparent rounded-full animate-spin"></div></div>
220:               ) : items.length > 0 ? (
221:                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
222:                   {items.map(item => (
223:                     <div key={item.id} className="p-6 bg-white rounded-2xl border border-gray-100 card-shadow hover:border-emi-navy transition-all">
224:                       <div className="flex justify-between items-start mb-4">
225:                         <h4 className="text-xl font-bold text-emi-navy">{item.puesto || item.titulo}</h4>
226:                         <div className="flex flex-wrap gap-1">
227:                           {(item.carreras && item.carreras.length > 0) ? (
228:                             item.carreras.map((c: string) => (
229:                               <span key={c} className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-[8px] font-black uppercase">
230:                                 {c}
231:                               </span>
232:                             ))
233:                           ) : (
234:                             <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-black uppercase">
235:                               {item.area || item.carrera || 'General'}
236:                             </span>
237:                           )}
238:                         </div>
239:                       </div>
240:                       <p className="text-gray-500 text-sm mb-6 line-clamp-3">{item.descripcion || item.detalles}</p>
241:                       <div className="flex items-center justify-between mt-auto">
242:                         <span className="text-xs font-bold text-emi-orange">{item.empresa_nombre || 'EMI'}</span>
243:                         <div className="flex items-center gap-3">
244:                           {item.archivo_data && (
245:                             <a 
246:                               href={item.archivo_data} 
247:                               download={item.archivo || 'convocatoria.pdf'}
248:                               onClick={(e) => e.stopPropagation()}
249:                               className="p-2 bg-gray-100 text-gray-500 rounded-lg hover:bg-emi-navy hover:text-white transition-all"
250:                               title="Descargar Convocatoria PDF"
251:                             >
252:                               <FileText size={16} />
253:                             </a>
254:                           )}
255:                           <button className="text-emi-navy font-black text-xs flex items-center gap-1">VER MÁS <ChevronRight size={14} /></button>
256:                         </div>
257:                       </div>
258:                     </div>
259:                   ))}
260:                 </div>
261:               ) : (
262:                 <div className="text-center py-20 text-gray-400">No se encontraron resultados para esta categoría.</div>
263:               )}
264:             </div>
265:           )}
266:         </div>
267:       </main>
268:     </div>
269:   );
270: };
271: 
272: export default PostulanteDashboard;
