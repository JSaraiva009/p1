import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';
import { sendEmail } from '../services/email.js';

const router = express.Router();

// Subscribe to newsletter (public)
router.post('/subscribe', async (req, res) => {
  try {
    const { email, name, source } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email é obrigatório' });
    }

    // Check if already subscribed
    const [existing] = await pool.execute(
      'SELECT * FROM newsletter_subscribers WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      if (existing[0].status === 'unsubscribed') {
        // Resubscribe
        await pool.execute(
          "UPDATE newsletter_subscribers SET status = 'active', unsubscribed_at = NULL WHERE email = ?",
          [email]
        );
        return res.json({ success: true, message: 'Resubscrito com sucesso!' });
      }
      return res.status(400).json({ error: 'Email já subscrito' });
    }

    await pool.execute(
      'INSERT INTO newsletter_subscribers (email, name, source) VALUES (?, ?, ?)',
      [email, name || null, source || 'website']
    );

    // Send welcome email
    try {
      await sendEmail({
        to: email,
        subject: 'Bem-vindo à Newsletter NextEra!',
        html: `
          <h2>Obrigado por subscrever!</h2>
          <p>Olá ${name || ''},</p>
          <p>Bem-vindo à newsletter da NextEra! Vais receber as últimas novidades sobre marketing digital, tecnologia e estratégia.</p>
          <p>Atenciosamente,<br>Equipa NextEra</p>
        `
      });
    } catch (emailError) {
      console.error('Welcome email failed:', emailError);
    }

    res.status(201).json({ success: true, message: 'Subscrito com sucesso!' });
  } catch (error) {
    console.error('Subscribe error:', error);
    res.status(500).json({ error: 'Erro ao subscrever' });
  }
});

// Unsubscribe (public)
router.post('/unsubscribe', async (req, res) => {
  try {
    const { email } = req.body;

    await pool.execute(
      "UPDATE newsletter_subscribers SET status = 'unsubscribed', unsubscribed_at = NOW() WHERE email = ?",
      [email]
    );

    res.json({ success: true, message: 'Cancelou a subscrição com sucesso' });
  } catch (error) {
    console.error('Unsubscribe error:', error);
    res.status(500).json({ error: 'Erro ao cancelar subscrição' });
  }
});

// Get all subscribers (admin only)
router.get('/subscribers', authenticateToken, async (req, res) => {
  try {
    const { status, page = 1, limit = 50 } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM newsletter_subscribers';
    const params = [];

    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [subscribers] = await pool.execute(query, params);
    const [countResult] = await pool.execute(
      'SELECT COUNT(*) as total FROM newsletter_subscribers' + (status ? ' WHERE status = ?' : ''),
      status ? [status] : []
    );

    res.json({
      data: subscribers,
      pagination: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get subscribers error:', error);
    res.status(500).json({ error: 'Erro ao obter subscritores' });
  }
});

// Get subscriber stats
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const [total] = await pool.execute('SELECT COUNT(*) as count FROM newsletter_subscribers');
    const [active] = await pool.execute("SELECT COUNT(*) as count FROM newsletter_subscribers WHERE status = 'active'");
    const [thisMonth] = await pool.execute(
      'SELECT COUNT(*) as count FROM newsletter_subscribers WHERE MONTH(created_at) = MONTH(NOW()) AND YEAR(created_at) = YEAR(NOW())'
    );

    res.json({
      total: total[0].count,
      active: active[0].count,
      thisMonth: thisMonth[0].count,
      unsubscribed: total[0].count - active[0].count
    });
  } catch (error) {
    console.error('Get newsletter stats error:', error);
    res.status(500).json({ error: 'Erro ao obter estatísticas' });
  }
});

// Export subscribers as CSV
router.get('/export', authenticateToken, async (req, res) => {
  try {
    const [subscribers] = await pool.execute(
      "SELECT email, name, status, created_at FROM newsletter_subscribers WHERE status = 'active'"
    );

    const csv = [
      'Email,Nome,Estado,Data de Subscrição',
      ...subscribers.map(s => `${s.email},${s.name || ''},${s.status},${s.created_at}`)
    ].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=newsletter_subscribers.csv');
    res.send(csv);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Erro ao exportar' });
  }
});

export default router;
