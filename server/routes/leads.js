import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';
import { sendEmail } from '../services/email.js';

const router = express.Router();

// Create new lead (public)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, company, service, message, source } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Nome e email são obrigatórios' });
    }

    const [result] = await pool.execute(
      `INSERT INTO leads (name, email, phone, company, service, message, source) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, email, phone || null, company || null, service || null, message || null, source || 'website']
    );

    // Send notification email to admin
    try {
      await sendEmail({
        to: process.env.ADMIN_EMAIL || 'admin@nextera.pt',
        subject: `Novo Lead: ${name}`,
        html: `
          <h2>Novo lead recebido!</h2>
          <p><strong>Nome:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Telefone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Empresa:</strong> ${company || 'N/A'}</p>
          <p><strong>Serviço:</strong> ${service || 'N/A'}</p>
          <p><strong>Mensagem:</strong> ${message || 'N/A'}</p>
        `
      });
    } catch (emailError) {
      console.error('Email notification failed:', emailError);
    }

    res.status(201).json({ 
      success: true, 
      message: 'Lead criado com sucesso',
      id: result.insertId 
    });
  } catch (error) {
    console.error('Create lead error:', error);
    res.status(500).json({ error: 'Erro ao criar lead' });
  }
});

// Get all leads (admin only)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { status, page = 1, limit = 20, search } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM leads';
    let countQuery = 'SELECT COUNT(*) as total FROM leads';
    const params = [];
    const conditions = [];

    if (status) {
      conditions.push('status = ?');
      params.push(status);
    }

    if (search) {
      conditions.push('(name LIKE ? OR email LIKE ? OR company LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (conditions.length > 0) {
      const whereClause = ' WHERE ' + conditions.join(' AND ');
      query += whereClause;
      countQuery += whereClause;
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [leads] = await pool.execute(query, params);
    const [countResult] = await pool.execute(countQuery, params.slice(0, -2));

    res.json({
      data: leads,
      pagination: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].total / limit)
      }
    });
  } catch (error) {
    console.error('Get leads error:', error);
    res.status(500).json({ error: 'Erro ao obter leads' });
  }
});

// Get single lead
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const [leads] = await pool.execute(
      'SELECT * FROM leads WHERE id = ?',
      [req.params.id]
    );

    if (leads.length === 0) {
      return res.status(404).json({ error: 'Lead não encontrado' });
    }

    res.json(leads[0]);
  } catch (error) {
    console.error('Get lead error:', error);
    res.status(500).json({ error: 'Erro ao obter lead' });
  }
});

// Update lead
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { status, notes, assigned_to, lead_score } = req.body;

    await pool.execute(
      `UPDATE leads SET 
        status = COALESCE(?, status),
        notes = COALESCE(?, notes),
        assigned_to = COALESCE(?, assigned_to),
        lead_score = COALESCE(?, lead_score)
       WHERE id = ?`,
      [status, notes, assigned_to, lead_score, req.params.id]
    );

    res.json({ success: true, message: 'Lead atualizado com sucesso' });
  } catch (error) {
    console.error('Update lead error:', error);
    res.status(500).json({ error: 'Erro ao atualizar lead' });
  }
});

// Delete lead
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    await pool.execute('DELETE FROM leads WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Lead eliminado com sucesso' });
  } catch (error) {
    console.error('Delete lead error:', error);
    res.status(500).json({ error: 'Erro ao eliminar lead' });
  }
});

// Get lead statistics
router.get('/stats/overview', authenticateToken, async (req, res) => {
  try {
    const [totalLeads] = await pool.execute('SELECT COUNT(*) as count FROM leads');
    const [newLeads] = await pool.execute("SELECT COUNT(*) as count FROM leads WHERE status = 'new'");
    const [convertedLeads] = await pool.execute("SELECT COUNT(*) as count FROM leads WHERE status = 'converted'");
    const [thisMonth] = await pool.execute(
      'SELECT COUNT(*) as count FROM leads WHERE MONTH(created_at) = MONTH(NOW()) AND YEAR(created_at) = YEAR(NOW())'
    );

    const [byStatus] = await pool.execute(
      'SELECT status, COUNT(*) as count FROM leads GROUP BY status'
    );

    const [bySource] = await pool.execute(
      'SELECT source, COUNT(*) as count FROM leads GROUP BY source ORDER BY count DESC LIMIT 5'
    );

    res.json({
      total: totalLeads[0].count,
      new: newLeads[0].count,
      converted: convertedLeads[0].count,
      thisMonth: thisMonth[0].count,
      conversionRate: totalLeads[0].count > 0 
        ? ((convertedLeads[0].count / totalLeads[0].count) * 100).toFixed(1) 
        : 0,
      byStatus,
      bySource
    });
  } catch (error) {
    console.error('Get lead stats error:', error);
    res.status(500).json({ error: 'Erro ao obter estatísticas' });
  }
});

export default router;
