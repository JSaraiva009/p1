import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all published posts (public)
router.get('/', async (req, res) => {
  try {
    const { category, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = "SELECT id, slug, title, excerpt, featured_image, category, tags, published_at, views FROM blog_posts WHERE status = 'published'";
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    query += ' ORDER BY published_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [posts] = await pool.execute(query, params);
    const [countResult] = await pool.execute(
      "SELECT COUNT(*) as total FROM blog_posts WHERE status = 'published'" + (category ? ' AND category = ?' : ''),
      category ? [category] : []
    );

    res.json({
      data: posts,
      pagination: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: 'Erro ao obter posts' });
  }
});

// Get single post by slug (public)
router.get('/post/:slug', async (req, res) => {
  try {
    const [posts] = await pool.execute(
      "SELECT * FROM blog_posts WHERE slug = ? AND status = 'published'",
      [req.params.slug]
    );

    if (posts.length === 0) {
      return res.status(404).json({ error: 'Post não encontrado' });
    }

    // Increment views
    await pool.execute(
      'UPDATE blog_posts SET views = views + 1 WHERE id = ?',
      [posts[0].id]
    );

    res.json(posts[0]);
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ error: 'Erro ao obter post' });
  }
});

// Get all posts including drafts (admin only)
router.get('/admin/all', authenticateToken, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM blog_posts';
    const params = [];

    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [posts] = await pool.execute(query, params);
    const [countResult] = await pool.execute(
      'SELECT COUNT(*) as total FROM blog_posts' + (status ? ' WHERE status = ?' : ''),
      status ? [status] : []
    );

    res.json({
      data: posts,
      pagination: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get admin posts error:', error);
    res.status(500).json({ error: 'Erro ao obter posts' });
  }
});

// Create new post (admin only)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { slug, title, excerpt, content, featured_image, category, tags, status, meta_title, meta_description } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO blog_posts (slug, title, excerpt, content, featured_image, category, tags, author_id, status, meta_title, meta_description, published_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug, title, excerpt, content, featured_image, category,
        JSON.stringify(tags || []), req.user.id, status || 'draft',
        meta_title || title, meta_description || excerpt,
        status === 'published' ? new Date() : null
      ]
    );

    res.status(201).json({ success: true, id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Slug já existe' });
    }
    console.error('Create post error:', error);
    res.status(500).json({ error: 'Erro ao criar post' });
  }
});

// Update post (admin only)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { slug, title, excerpt, content, featured_image, category, tags, status, meta_title, meta_description } = req.body;

    // If publishing for the first time, set published_at
    const [existing] = await pool.execute('SELECT status, published_at FROM blog_posts WHERE id = ?', [req.params.id]);
    const publishedAt = status === 'published' && (!existing[0].published_at || existing[0].status !== 'published')
      ? new Date()
      : existing[0].published_at;

    await pool.execute(
      `UPDATE blog_posts SET 
        slug = COALESCE(?, slug),
        title = COALESCE(?, title),
        excerpt = COALESCE(?, excerpt),
        content = COALESCE(?, content),
        featured_image = COALESCE(?, featured_image),
        category = COALESCE(?, category),
        tags = COALESCE(?, tags),
        status = COALESCE(?, status),
        meta_title = COALESCE(?, meta_title),
        meta_description = COALESCE(?, meta_description),
        published_at = ?
       WHERE id = ?`,
      [slug, title, excerpt, content, featured_image, category, JSON.stringify(tags), status, meta_title, meta_description, publishedAt, req.params.id]
    );

    res.json({ success: true, message: 'Post atualizado' });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ error: 'Erro ao atualizar post' });
  }
});

// Delete post (admin only)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    await pool.execute('DELETE FROM blog_posts WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Post eliminado' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ error: 'Erro ao eliminar post' });
  }
});

// Get categories
router.get('/categories', async (req, res) => {
  try {
    const [categories] = await pool.execute(
      "SELECT category, COUNT(*) as count FROM blog_posts WHERE status = 'published' AND category IS NOT NULL GROUP BY category"
    );
    res.json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Erro ao obter categorias' });
  }
});

export default router;
