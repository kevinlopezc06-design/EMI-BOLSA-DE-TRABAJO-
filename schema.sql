-- Esquema de Base de Datos para pgAdmin

-- Habilitar extensión para UUID si no está habilitada
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla de Empresas
CREATE TABLE IF NOT EXISTS empresas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    empresa_nombre TEXT NOT NULL,
    responsable_nombre TEXT NOT NULL,
    responsable_celular TEXT NOT NULL,
    empresa_nit TEXT NOT NULL,
    empresa_telefono TEXT NOT NULL,
    empresa_direccion TEXT NOT NULL,
    empresa_web TEXT,
    status TEXT DEFAULT 'pendiente',
    email TEXT UNIQUE,
    password TEXT,
    logo TEXT,
    logo_data TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Ofertas Laborales
CREATE TABLE IF NOT EXISTS ofertas_laborales (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    empresa_id UUID REFERENCES empresas(id) ON DELETE CASCADE,
    empresa_nombre TEXT DEFAULT 'EMI',
    puesto TEXT NOT NULL,
    area TEXT,
    carreras TEXT[],
    descripcion TEXT,
    archivo TEXT,
    archivo_data TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Pasantías
CREATE TABLE IF NOT EXISTS pasantias (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    empresa_id UUID REFERENCES empresas(id) ON DELETE CASCADE,
    empresa_nombre TEXT DEFAULT 'EMI',
    titulo TEXT NOT NULL,
    carreras TEXT[],
    descripcion TEXT,
    archivo TEXT,
    archivo_data TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Convenios
CREATE TABLE IF NOT EXISTS convenios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    empresa_id UUID REFERENCES empresas(id) ON DELETE CASCADE,
    empresa_nombre TEXT DEFAULT 'EMI',
    titulo TEXT NOT NULL,
    detalles TEXT,
    archivo TEXT,
    archivo_data TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
