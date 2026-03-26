import React from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  ChevronRight, 
  ArrowRight, 
  Briefcase, 
  GraduationCap, 
  Handshake, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  MapPin, 
  Phone, 
  Mail, 
  Globe 
} from 'lucide-react';
import { cn } from '../lib/utils';

const EMI_LOGO_URL = 'data:image/png;base64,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';

interface LandingPageProps {
  onNavigate: (view: string) => void;
}

export const LandingPage = ({ onNavigate }: LandingPageProps) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-emi-navy">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://picsum.photos/seed/university/1920/1080" 
            alt="EMI Campus" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emi-navy via-emi-navy/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 lg:px-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emi-gold/20 rounded-full mb-8 border border-emi-gold/30">
              <span className="w-2 h-2 bg-emi-gold rounded-full animate-pulse" />
              <span className="text-emi-gold text-xs font-black uppercase tracking-widest">Bolsa de Trabajo EMI</span>
            </div>
            <h1 className="text-5xl lg:text-8xl font-black text-white leading-[0.9] mb-8 uppercase tracking-tighter">
              CONECTANDO <br />
              <span className="text-emi-gold">TALENTO</span> CON <br />
              OPORTUNIDADES
            </h1>
            <p className="text-xl text-white/70 mb-12 max-w-xl font-medium leading-relaxed">
              La plataforma oficial de la Escuela Militar de Ingeniería para la inserción laboral de nuestros estudiantes y graduados.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <button 
                onClick={() => onNavigate('postulante')}
                className="group flex items-center gap-4 px-8 py-5 bg-emi-gold text-emi-navy rounded-2xl font-black hover:scale-105 transition-all shadow-xl shadow-emi-gold/20"
              >
                SOY POSTULANTE
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => onNavigate('login')}
                className="group flex items-center gap-4 px-8 py-5 bg-white/10 text-white border border-white/20 rounded-2xl font-black hover:bg-white/20 transition-all backdrop-blur-md"
              >
                ACCESO EMPRESAS
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-20 right-20 hidden lg:flex gap-10">
          {[
            { label: 'OFERTAS', value: '500+', icon: Briefcase },
            { label: 'PASANTÍAS', value: '200+', icon: GraduationCap },
            { label: 'CONVENIOS', icon: Handshake, value: '50+' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + (i * 0.1) }}
              className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 w-40"
            >
              <stat.icon className="text-emi-gold mb-4" size={24} />
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-[10px] text-white/50 font-black uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-emi-cream">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl lg:text-6xl font-black text-emi-navy mb-6 uppercase tracking-tighter">¿POR QUÉ ELEGIRNOS?</h2>
            <p className="text-gray-500 font-medium">Ofrecemos un ecosistema diseñado para potenciar el crecimiento profesional de nuestra comunidad académica.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'TALENTO CALIFICADO',
                desc: 'Acceso directo a estudiantes y graduados con la excelencia académica que caracteriza a la EMI.',
                icon: Users,
                color: 'bg-blue-50 text-blue-600'
              },
              {
                title: 'GESTIÓN ÁGIL',
                desc: 'Plataforma intuitiva para publicar ofertas, gestionar postulaciones y convenios en tiempo real.',
                icon: Building2,
                color: 'bg-orange-50 text-orange-600'
              },
              {
                title: 'SEGURIDAD Y RESPALDO',
                desc: 'Procesos validados y respaldados por la Escuela Militar de Ingeniería.',
                icon: ShieldCheck,
                color: 'bg-green-50 text-green-600'
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[40px] card-shadow border border-gray-100"
              >
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8", feature.color)}>
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-black text-emi-navy mb-4 uppercase tracking-tight">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="bg-gradient-to-r from-emi-navy to-sky-900 rounded-[50px] p-12 lg:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
              <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-full h-full object-contain translate-x-1/4 translate-y-1/4 scale-150" referrerPolicy="no-referrer" />
            </div>
            
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 uppercase tracking-tighter leading-none">
                ¿ERES UNA EMPRESA? <br />
                <span className="text-emi-gold">ÚNETE A NOSOTROS</span>
              </h2>
              <p className="text-white/70 text-lg mb-12 font-medium">
                Registra tu empresa hoy mismo y comienza a publicar tus ofertas laborales y pasantías para llegar al mejor talento de Bolivia.
              </p>
              <button 
                onClick={() => onNavigate('register-empresa')}
                className="px-10 py-5 bg-white text-emi-navy rounded-2xl font-black hover:scale-105 transition-all shadow-2xl"
              >
                REGISTRAR MI EMPRESA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emi-navy py-20 text-white">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-4 mb-8">
                <img src={EMI_LOGO_URL} alt="EMI Logo" className="w-16 h-16 object-contain brightness-0 invert" referrerPolicy="no-referrer" />
                <div>
                  <div className="text-2xl font-black tracking-tighter">EMI BOLIVIA</div>
                  <div className="text-emi-gold text-[10px] font-black uppercase tracking-widest">Bolsa de Trabajo</div>
                </div>
              </div>
              <p className="text-white/50 max-w-md font-medium leading-relaxed">
                Formando profesionales de excelencia, con valores éticos y morales, comprometidos con el desarrollo integral del Estado.
              </p>
            </div>
            
            <div>
              <h4 className="text-emi-gold font-black uppercase tracking-widest text-xs mb-8">Contacto</h4>
              <ul className="space-y-4 text-white/70 font-medium">
                <li className="flex items-center gap-3"><MapPin size={18} className="text-emi-gold" /> Av. Rafael Pabón, Irpavi</li>
                <li className="flex items-center gap-3"><Phone size={18} className="text-emi-gold" /> +591 2 2721111</li>
                <li className="flex items-center gap-3"><Mail size={18} className="text-emi-gold" /> contacto@emi.bo</li>
                <li className="flex items-center gap-3"><Globe size={18} className="text-emi-gold" /> www.emi.bo</li>
              </ul>
            </div>

            <div>
              <h4 className="text-emi-gold font-black uppercase tracking-widest text-xs mb-8">Síguenos</h4>
              <div className="flex gap-4">
                {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-emi-gold hover:text-emi-navy transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white/30 text-xs font-medium">© 2026 Escuela Militar de Ingeniería. Todos los derechos reservados.</div>
            <div className="flex gap-8 text-white/30 text-xs font-black uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Privacidad</a>
              <a href="#" className="hover:text-white transition-colors">Términos</a>
              <a href="#" className="hover:text-white transition-colors">Ayuda</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
