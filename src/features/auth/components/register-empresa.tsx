import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserCircle, 
  Phone, 
  Building, 
  FileText, 
  MapPin, 
  Globe, 
  ArrowRight, 
  ArrowLeft, 
  Check 
} from 'lucide-react';
import { supabase } from '../../../lib/supabase/client';
import { cn } from '../../../lib/utils';
import { AlertModal } from '../../../componentes/organismo/modal_confirmacion';

const EMI_LOGO_URL = 'data:image/png;base64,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|
28: 
29: interface RegisterEmpresaProps {
30:   onBack: () => void;
31: }
32: 
33: export const RegisterEmpresa = ({ onBack }: RegisterEmpresaProps) => {
34:   const [step, setStep] = useState(1);
35:   const [formData, setFormData] = useState({
36:     responsable_nombre: '',
37:     responsable_celular: '',
38:     empresa_nombre: '',
39:     empresa_nit: '',
40:     empresa_telefono: '',
41:     empresa_direccion: '',
42:     empresa_web: '',
43:   });
44: 
45:   // Custom UI Alert
46:   const [alertConfig, setAlertConfig] = useState<{ isOpen: boolean, title: string, message: string, type: 'info' | 'success' | 'error' }>({ isOpen: false, title: '', message: '', type: 'info' });
47: 
48:   const handleRegister = async () => {
49:     if (!formData.responsable_nombre || !formData.responsable_celular || !formData.empresa_nombre || !formData.empresa_nit || !formData.empresa_telefono || !formData.empresa_direccion) {
50:       setAlertConfig({ isOpen: true, title: 'Campos Incompletos', message: 'Por favor, complete todos los campos obligatorios.', type: 'error' });
51:       return;
52:     }
53: 
54:     try {
55:       const { error } = await supabase
56:         .from('empresas')
57:         .insert([{
58:           ...formData,
59:           status: 'pendiente'
60:         }]);
61:       
62:       if (error) throw error;
63:       
64:       setAlertConfig({ 
65:         isOpen: true, 
66:         title: '¡REGISTRO EXITOSO!', 
67:         message: 'Su solicitud ha sido enviada correctamente. El administrador de la EMI revisará su información y se pondrá en contacto para entregarle sus credenciales de acceso.', 
68:         type: 'success' 
69:       });
70:     } catch (err: any) {
71:       setAlertConfig({ isOpen: true, title: 'Error', message: 'No se pudo registrar: ' + err.message, type: 'error' });
72:     }
73:   };
74: 
75:   return (
76:     <div className="max-w-2xl mx-auto px-6 py-12">
77:       <div className="flex items-center justify-between mb-12">
78:         <div className="flex items-center gap-4">
79:           <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg overflow-hidden p-1">
80:             <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
81:           </div>
82:           <div className="flex items-center gap-4">
83:             <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all", step === 1 ? "bg-emi-orange text-white" : "bg-gray-200 text-gray-500")}>1</div>
84:             <div className="h-px w-12 bg-gray-200"></div>
85:             <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all", step === 2 ? "bg-emi-navy text-white" : "bg-gray-200 text-gray-500")}>2</div>
86:           </div>
87:         </div>
88:         <h2 className="text-2xl font-black text-emi-navy">REGISTRO EMPRESA</h2>
89:       </div>
90: 
91:       <AnimatePresence mode="wait">
92:         {step === 1 ? (
93:           <motion.div 
94:             key="step1"
95:             initial={{ opacity: 0, x: -20 }}
96:             animate={{ opacity: 1, x: 0 }}
97:             exit={{ opacity: 0, x: 20 }}
98:             className="space-y-6"
99:           >
100:             <h3 className="text-xl font-bold text-gray-700">Paso 1 - Datos del Responsable</h3>
101:             <div className="grid grid-cols-1 gap-4">
102:               <div className="relative">
103:                 <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
104:                 <input 
105:                   type="text" 
106:                   placeholder="Nombre Completo del Responsable" 
107:                   className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-orange"
108:                   value={formData.responsable_nombre}
109:                   onChange={e => setFormData({...formData, responsable_nombre: e.target.value})}
110:                 />
111:               </div>
112:               <div className="relative">
113:                 <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
114:                 <input 
115:                   type="text" 
116:                   placeholder="Celular de Contacto" 
117:                   className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-orange"
118:                   value={formData.responsable_celular}
119:                   onChange={e => setFormData({...formData, responsable_celular: e.target.value})}
120:                 />
121:               </div>
122:             </div>
123:             <button 
124:               onClick={() => setStep(2)}
125:               className="w-full py-4 bg-emi-navy text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
126:             >
127:               <span>SIGUIENTE PASO</span>
128:               <ArrowRight size={20} />
129:             </button>
130:           </motion.div>
131:         ) : (
132:           <motion.div 
133:             key="step2"
134:             initial={{ opacity: 0, x: 20 }}
135:             animate={{ opacity: 1, x: 0 }}
136:             exit={{ opacity: 0, x: -20 }}
137:             className="space-y-6"
138:           >
139:             <h3 className="text-xl font-bold text-gray-700">Paso 2 - Información Institucional</h3>
140:             <div className="grid grid-cols-1 gap-4">
141:               <div className="relative">
142:                 <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
143:                 <input 
144:                   type="text" 
145:                   placeholder="Nombre de la empresa" 
146:                   className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
147:                   value={formData.empresa_nombre}
148:                   onChange={e => setFormData({...formData, empresa_nombre: e.target.value})}
149:                 />
150:               </div>
151:               <div className="relative">
152:                 <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
153:                 <input 
154:                   type="text" 
155:                   placeholder="NIT (Número de Identificación Tributaria)" 
156:                   className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
157:                   value={formData.empresa_nit}
158:                   onChange={e => setFormData({...formData, empresa_nit: e.target.value})}
159:                 />
160:               </div>
161:               <div className="relative">
162:                 <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
163:                 <input 
164:                   type="text" 
165:                   placeholder="Teléfono fijo" 
166:                   className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
167:                   value={formData.empresa_telefono}
168:                   onChange={e => setFormData({...formData, empresa_telefono: e.target.value})}
169:                 />
170:               </div>
171:               <div className="relative">
172:                 <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
173:                 <input 
174:                   type="text" 
175:                   placeholder="Dirección" 
176:                   className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
177:                   value={formData.empresa_direccion}
178:                   onChange={e => setFormData({...formData, empresa_direccion: e.target.value})}
179:                 />
180:               </div>
181:               <div className="relative">
182:                 <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
183:                 <input 
184:                   type="text" 
185:                   placeholder="Sitio Web (Opcional)" 
186:                   className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-emi-navy"
187:                   value={formData.empresa_web}
188:                   onChange={e => setFormData({...formData, empresa_web: e.target.value})}
189:                 />
190:               </div>
191:             </div>
192:             <div className="flex gap-4">
193:               <button 
194:                 onClick={() => setStep(1)}
195:                 className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-all"
196:               >
197:                 <ArrowLeft size={20} />
198:                 <span>ATRÁS</span>
199:               </button>
200:               <button 
201:                 onClick={handleRegister}
202:                 className="flex-[2] py-4 bg-emi-orange text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all"
203:               >
204:                 <span>REGISTRAR EMPRESA</span>
205:                 <Check size={20} />
206:               </button>
207:             </div>
208:           </motion.div>
209:         )}
210:       </AnimatePresence>
211: 
212:       <AlertModal 
213:         isOpen={alertConfig.isOpen} 
214:         onClose={() => {
215:           setAlertConfig({ ...alertConfig, isOpen: false });
216:           if (alertConfig.type === 'success') onBack();
217:         }} 
218:         title={alertConfig.title} 
219:         message={alertConfig.message} 
220:         type={alertConfig.type} 
221:       />
222:     </div>
223:   );
224: };
225: 
226: export default RegisterEmpresa;
