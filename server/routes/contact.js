import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';
import { sendEmail } from '../services/email.js';

const router = express.Router();

// Submit contact form (public)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Nome, email e mensagem são obrigatórios' });
    }

    const [result] = await pool.execute(
      'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || null, subject || null, message]
    );

    // Send notification email
    try {
      await sendEmail({
        to: process.env.ADMIN_EMAIL || 'admin@nextera.pt',
        subject: `Nova mensagem de contacto: ${subject || 'Sem assunto'}`,
        html: `
          <h2>Nova mensagem de contacto</h2>
          <p><strong>Nome:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Telefone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Assunto:</strong> ${subject || 'N/A'}</p>
          <p><strong>Mensagem:</strong></p>
          <p>${message}</p>
        `
      });

      // Send auto-reply to user
      await sendEmail({
        to: email,
        subject: 'Recebemos a sua mensagem - NextEra',
        html: `
          <h2>Obrigado pelo seu contacto!</h2>
          <p>Olá ${name},</p>
          <p>Recebemos a sua mensagem e entraremos em contacto consigo brevemente.</p>
          <p>Atenciosamente,<br>Equipa NextEra</p>
        `
      });
    } catch (emailError) {
      console.error('Email notification failed:', emailError);
    }

    res.status(201).json({ 
      success: true, 
      message: 'Mensagem enviada com sucesso!',
      id: result.insertId 
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Erro ao enviar mensagem' });
  }
});

// Get all messages (admin only)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM contact_messages';
    const params = [];

    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [messages] = await pool.execute(query, params);
    const [countResult] = await pool.execute(
      'SELECT COUNT(*) as total FROM contact_messages' + (status ? ' WHERE status = ?' : ''),
      status ? [status] : []
    );

    res.json({
      data: messages,
      pagination: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Erro ao obter mensagens' });
  }
});

// Update message status
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;

    await pool.execute(
      'UPDATE contact_messages SET status = ?, replied_at = ? WHERE id = ?',
      [status, status === 'replied' ? new Date() : null, req.params.id]
    );

    res.json({ success: true, message: 'Estado atualizado' });
  } catch (error) {
    console.error('Update message error:', error);
    res.status(500).json({ error: 'Erro ao atualizar mensagem' });
  }
});

// Delete message
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    await pool.execute('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Mensagem eliminada' });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ error: 'Erro ao eliminar mensagem' });
  }
});

export default router;
