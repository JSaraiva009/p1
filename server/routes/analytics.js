import express from 'express';
import pool from '../config/database.js';
import UAParser from 'ua-parser-js';

const router = express.Router();

// Track page view (public)
router.post('/pageview', async (req, res) => {
  try {
    const { page_url, page_title, referrer, session_id } = req.body;
    const userAgent = req.headers['user-agent'] || '';
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    // Parse user agent
    const parser = new UAParser(userAgent);
    const result = parser.getResult();
    
    const deviceType = result.device.type || 'desktop';
    const browser = result.browser.name || null;

    await pool.execute(
      `INSERT INTO page_views (page_url, page_title, referrer, user_agent, ip_address, session_id, device_type, browser) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [page_url, page_title, referrer || null, userAgent, ip, session_id || null, deviceType, browser]
    );

    res.json({ success: true });
  } catch (error) {
    console.error('Track pageview error:', error);
    res.status(500).json({ error: 'Erro ao registar visualização' });
  }
});

// Track event (public)
router.post('/event', async (req, res) => {
  try {
    const { event_name, event_data, session_id } = req.body;
    
    // For now, we can log events or store them in a separate table
    console.log('Event tracked:', { event_name, event_data, session_id });
    
    res.json({ success: true });
  } catch (error) {
    console.error('Track event error:', error);
    res.status(500).json({ error: 'Erro ao registar evento' });
  }
});

export default router;
