export type UserRole = 'admin' | 'empresa' | 'postulante';

export const CARRERAS = [
  'ING SISTEMAS',
  'ING MECATRONICA',
  'ING SISTEMAS ELECTRONICOS',
  'ING AMBIENTAL',
  'ING AGRONOMIA',
  'ING CIVIL',
  'ING INDUSTRIAL',
  'ING COMERCIAL'
] as const;

export interface Usuario {
  id: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface Empresa {
  id: string;
  usuario_id?: string | null;
  responsable_nombre: string;
  responsable_celular: string;
  empresa_nombre: string;
  empresa_web?: string;
  empresa_nit?: string;
  empresa_telefono?: string;
  empresa_direccion?: string;
  empresa_descripcion?: string;
  email?: string;
  password?: string;
  created_at: string;
  status?: 'pendiente' | 'activo';
  logo?: string;
  logo_data?: string;
}

export interface Postulante {
  id: string;
  usuario_id: string;
  nombre_completo: string;
  celular?: string;
  carrera?: string;
  created_at: string;
}

export interface OfertaLaboral {
  id: string;
  empresa_id: string;
  empresa_nombre?: string;
  puesto: string;
  experiencia?: string;
  area?: string;
  carreras?: string[];
  descripcion?: string;
  archivo?: string;
  archivo_data?: string;
  created_at: string;
}

export interface Pasantia {
  id: string;
  empresa_id: string;
  titulo: string;
  descripcion?: string;
  requisitos?: string;
  carreras?: string[];
  archivo?: string;
  archivo_data?: string;
  created_at: string;
}

export interface Convenio {
  id: string;
  empresa_id: string;
  titulo: string;
  detalles?: string;
  fecha_inicio?: string;
  fecha_fin?: string;
  archivo?: string;
  archivo_data?: string;
  created_at: string;
}
