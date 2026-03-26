import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // API Routes
  
  // Empresas
  app.get('/api/empresas', async (req, res) => {
    try {
      const { status } = req.query;
      let query = 'SELECT * FROM empresas';
      let values: any[] = [];
      
      if (status) {
        query += ' WHERE status = $1';
        values.push(status);
      }
      
      query += ' ORDER BY created_at DESC';
      const result = await pool.query(query, values);
      res.json(result.rows);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/empresas', async (req, res) => {
    try {
      const { empresa_nombre, responsable_nombre, responsable_celular, empresa_nit, empresa_telefono, empresa_direccion, empresa_web, status } = req.body;
      const query = `
        INSERT INTO empresas (empresa_nombre, responsable_nombre, responsable_celular, empresa_nit, empresa_telefono, empresa_direccion, empresa_web, status)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
      `;
      const values = [empresa_nombre, responsable_nombre, responsable_celular, empresa_nit, empresa_telefono, empresa_direccion, empresa_web, status || 'pendiente'];
      const result = await pool.query(query, values);
      res.json(result.rows[0]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/empresas/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const fields = Object.keys(req.body);
      const values = Object.values(req.body);
      
      const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
      const query = `UPDATE empresas SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`;
      
      const result = await pool.query(query, [...values, id]);
      res.json(result.rows[0]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/empresas/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await pool.query('DELETE FROM empresas WHERE id = $1', [id]);
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Ofertas Laborales
  app.get('/api/ofertas_laborales', async (req, res) => {
    try {
      const { empresa_id } = req.query;
      let query = 'SELECT * FROM ofertas_laborales';
      let values: any[] = [];
      
      if (empresa_id) {
        query += ' WHERE empresa_id = $1';
        values.push(empresa_id);
      }
      
      query += ' ORDER BY created_at DESC';
      const result = await pool.query(query, values);
      res.json(result.rows);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/ofertas_laborales', async (req, res) => {
    try {
      const { empresa_id, empresa_nombre, puesto, area, carreras, descripcion, archivo, archivo_data } = req.body;
      const query = `
        INSERT INTO ofertas_laborales (empresa_id, empresa_nombre, puesto, area, carreras, descripcion, archivo, archivo_data)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
      `;
      const values = [empresa_id, empresa_nombre, puesto, area, carreras, descripcion, archivo, archivo_data];
      const result = await pool.query(query, values);
      res.json(result.rows[0]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/ofertas_laborales/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const fields = Object.keys(req.body);
      const values = Object.values(req.body);
      const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
      const query = `UPDATE ofertas_laborales SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`;
      const result = await pool.query(query, [...values, id]);
      res.json(result.rows[0]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/ofertas_laborales/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await pool.query('DELETE FROM ofertas_laborales WHERE id = $1', [id]);
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Pasantías
  app.get('/api/pasantias', async (req, res) => {
    try {
      const { empresa_id } = req.query;
      let query = 'SELECT * FROM pasantias';
      let values: any[] = [];
      if (empresa_id) {
        query += ' WHERE empresa_id = $1';
        values.push(empresa_id);
      }
      query += ' ORDER BY created_at DESC';
      const result = await pool.query(query, values);
      res.json(result.rows);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/pasantias', async (req, res) => {
    try {
      const { empresa_id, empresa_nombre, titulo, carreras, descripcion, archivo, archivo_data } = req.body;
      const query = `
        INSERT INTO pasantias (empresa_id, empresa_nombre, titulo, carreras, descripcion, archivo, archivo_data)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        RETURNING *
      `;
      const values = [empresa_id, empresa_nombre, titulo, carreras, descripcion, archivo, archivo_data];
      const result = await pool.query(query, values);
      res.json(result.rows[0]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/pasantias/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const fields = Object.keys(req.body);
      const values = Object.values(req.body);
      const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
      const query = `UPDATE pasantias SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`;
      const result = await pool.query(query, [...values, id]);
      res.json(result.rows[0]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/pasantias/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await pool.query('DELETE FROM pasantias WHERE id = $1', [id]);
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Convenios
  app.get('/api/convenios', async (req, res) => {
    try {
      const { empresa_id } = req.query;
      let query = 'SELECT * FROM convenios';
      let values: any[] = [];
      if (empresa_id) {
        query += ' WHERE empresa_id = $1';
        values.push(empresa_id);
      }
      query += ' ORDER BY created_at DESC';
      const result = await pool.query(query, values);
      res.json(result.rows);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/convenios', async (req, res) => {
    try {
      const { empresa_id, empresa_nombre, titulo, detalles, archivo, archivo_data } = req.body;
      const query = `
        INSERT INTO convenios (empresa_id, empresa_nombre, titulo, detalles, archivo, archivo_data)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
      `;
      const values = [empresa_id, empresa_nombre, titulo, detalles, archivo, archivo_data];
      const result = await pool.query(query, values);
      res.json(result.rows[0]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/convenios/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const fields = Object.keys(req.body);
      const values = Object.values(req.body);
      const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
      const query = `UPDATE convenios SET ${setClause} WHERE id = $${fields.length + 1} RETURNING *`;
      const result = await pool.query(query, [...values, id]);
      res.json(result.rows[0]);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/convenios/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await pool.query('DELETE FROM convenios WHERE id = $1', [id]);
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
