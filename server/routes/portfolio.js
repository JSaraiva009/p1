import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all published projects (public)
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query;

    let query = "SELECT * FROM portfolio_projects WHERE status = 'published'";
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (featured === 'true') {
      query += ' AND featured = TRUE';
    }

    query += ' ORDER BY sort_order ASC, created_at DESC';

    const [projects] = await pool.execute(query, params);
    res.json(projects);
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ error: 'Erro ao obter projetos' });
  }
});

// Get single project by slug (public)
router.get('/project/:slug', async (req, res) => {
  try {
    const [projects] = await pool.execute(
      "SELECT * FROM portfolio_projects WHERE slug = ? AND status = 'published'",
      [req.params.slug]
    );

    if (projects.length === 0) {
      return res.status(404).json({ error: 'Projeto não encontrado' });
    }

    res.json(projects[0]);
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ error: 'Erro ao obter projeto' });
  }
});

// Get all projects including drafts (admin only)
router.get('/admin/all', authenticateToken, async (req, res) => {
  try {
    const [projects] = await pool.execute(
      'SELECT * FROM portfolio_projects ORDER BY sort_order ASC, created_at DESC'
    );
    res.json(projects);
  } catch (error) {
    console.error('Get admin projects error:', error);
    res.status(500).json({ error: 'Erro ao obter projetos' });
  }
});

// Create new project (admin only)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      slug, title, client, description, full_description, category, tags,
      featured_image, gallery, website_url, testimonial, testimonial_author,
      results, status, featured, sort_order
    } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO portfolio_projects 
        (slug, title, client, description, full_description, category, tags, featured_image, gallery, website_url, testimonial, testimonial_author, results, status, featured, sort_order) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug, title, client, description, full_description, category,
        JSON.stringify(tags || []), featured_image, JSON.stringify(gallery || []),
        website_url, testimonial, testimonial_author, JSON.stringify(results || {}),
        status || 'draft', featured || false, sort_order || 0
      ]
    );

    res.status(201).json({ success: true, id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Slug já existe' });
    }
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Erro ao criar projeto' });
  }
});

// Update project (admin only)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const {
      slug, title, client, description, full_description, category, tags,
      featured_image, gallery, website_url, testimonial, testimonial_author,
      results, status, featured, sort_order
    } = req.body;

    await pool.execute(
      `UPDATE portfolio_projects SET 
        slug = COALESCE(?, slug),
        title = COALESCE(?, title),
        client = COALESCE(?, client),
        description = COALESCE(?, description),
        full_description = COALESCE(?, full_description),
        category = COALESCE(?, category),
        tags = COALESCE(?, tags),
        featured_image = COALESCE(?, featured_image),
        gallery = COALESCE(?, gallery),
        website_url = COALESCE(?, website_url),
        testimonial = COALESCE(?, testimonial),
        testimonial_author = COALESCE(?, testimonial_author),
        results = COALESCE(?, results),
        status = COALESCE(?, status),
        featured = COALESCE(?, featured),
        sort_order = COALESCE(?, sort_order)
       WHERE id = ?`,
      [
        slug, title, client, description, full_description, category,
        tags ? JSON.stringify(tags) : null, featured_image, gallery ? JSON.stringify(gallery) : null,
        website_url, testimonial, testimonial_author, results ? JSON.stringify(results) : null,
        status, featured, sort_order, req.params.id
      ]
    );

    res.json({ success: true, message: 'Projeto atualizado' });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ error: 'Erro ao atualizar projeto' });
  }
});

// Delete project (admin only)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    await pool.execute('DELETE FROM portfolio_projects WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Projeto eliminado' });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ error: 'Erro ao eliminar projeto' });
  }
});

// Get categories
router.get('/categories', async (req, res) => {
  try {
    const [categories] = await pool.execute(
      "SELECT category, COUNT(*) as count FROM portfolio_projects WHERE status = 'published' AND category IS NOT NULL GROUP BY category"
    );
    res.json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Erro ao obter categorias' });
  }
});

export default router;
