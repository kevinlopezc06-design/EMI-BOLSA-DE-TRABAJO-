export interface Notification {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'success';
  created_at: string;
}

export interface Empresa {
  id: string;
  nombre_comercial: string;
  razon_social: string;
  nit: string;
  sector: string;
  ciudad: string;
  direccion: string;
  telefono: string;
  email_contacto: string;
  nombre_contacto: string;
  cargo_contacto: string;
  sitio_web?: string;
  status: 'pendiente' | 'aprobado' | 'rechazado';
  created_at: string;
  email_login?: string;
  password_login?: string;
}

export interface OfertaLaboral {
  id: string;
  empresa_id: string;
  titulo: string;
  descripcion: string;
  requisitos: string;
  carreras: string[];
  tipo_contrato: string;
  ubicacion: string;
  salario?: string;
  fecha_limite: string;
  created_at: string;
  pdf_url?: string;
  empresas?: { nombre_comercial: string };
}

export interface Pasantia {
  id: string;
  empresa_id: string;
  titulo: string;
  descripcion: string;
  requisitos: string;
  carreras: string[];
  duracion: string;
  beneficios?: string;
  fecha_limite: string;
  created_at: string;
  pdf_url?: string;
  empresas?: { nombre_comercial: string };
}

export interface Convenio {
  id: string;
  empresa_id: string;
  titulo: string;
  descripcion: string;
  tipo_convenio: string;
  fecha_inicio: string;
  fecha_fin: string;
  created_at: string;
  pdf_url?: string;
  empresas?: { nombre_comercial: string };
}

export type UserRole = 'admin' | 'empresa' | 'postulante';

export interface User {
  role: UserRole;
  email: string;
  empresaId?: string;
  empresaNombre?: string;
}
