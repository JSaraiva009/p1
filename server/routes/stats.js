import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get dashboard overview stats (admin only)
router.get('/dashboard', authenticateToken, async (req, res) => {
  try {
    // Leads stats
    const [totalLeads] = await pool.execute('SELECT COUNT(*) as count FROM leads');
    const [newLeads] = await pool.execute("SELECT COUNT(*) as count FROM leads WHERE status = 'new'");
    const [convertedLeads] = await pool.execute("SELECT COUNT(*) as count FROM leads WHERE status = 'converted'");
    
    // Newsletter stats
    const [totalSubscribers] = await pool.execute("SELECT COUNT(*) as count FROM newsletter_subscribers WHERE status = 'active'");
    
    // Messages stats
    const [unreadMessages] = await pool.execute("SELECT COUNT(*) as count FROM contact_messages WHERE status = 'unread'");
    
    // Page views stats
    const [todayViews] = await pool.execute(
      'SELECT COUNT(*) as count FROM page_views WHERE DATE(created_at) = CURDATE()'
    );
    const [weekViews] = await pool.execute(
      'SELECT COUNT(*) as count FROM page_views WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)'
    );
    const [monthViews] = await pool.execute(
      'SELECT COUNT(*) as count FROM page_views WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)'
    );

    // Blog stats
    const [publishedPosts] = await pool.execute("SELECT COUNT(*) as count FROM blog_posts WHERE status = 'published'");
    const [totalPostViews] = await pool.execute('SELECT COALESCE(SUM(views), 0) as count FROM blog_posts');

    // Leads by day (last 30 days)
    const [leadsByDay] = await pool.execute(`
      SELECT DATE(created_at) as date, COUNT(*) as count 
      FROM leads 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY DATE(created_at) 
      ORDER BY date ASC
    `);

    // Page views by day (last 30 days)
    const [viewsByDay] = await pool.execute(`
      SELECT DATE(created_at) as date, COUNT(*) as count 
      FROM page_views 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY DATE(created_at) 
      ORDER BY date ASC
    `);

    // Top pages
    const [topPages] = await pool.execute(`
      SELECT page_url, COUNT(*) as views 
      FROM page_views 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY page_url 
      ORDER BY views DESC 
      LIMIT 10
    `);

    // Lead sources
    const [leadSources] = await pool.execute(`
      SELECT source, COUNT(*) as count 
      FROM leads 
      GROUP BY source 
      ORDER BY count DESC
    `);

    // Lead status distribution
    const [leadStatuses] = await pool.execute(`
      SELECT status, COUNT(*) as count 
      FROM leads 
      GROUP BY status
    `);

    res.json({
      overview: {
        leads: {
          total: totalLeads[0].count,
          new: newLeads[0].count,
          converted: convertedLeads[0].count,
          conversionRate: totalLeads[0].count > 0 
            ? ((convertedLeads[0].count / totalLeads[0].count) * 100).toFixed(1) 
            : 0
        },
        newsletter: {
          subscribers: totalSubscribers[0].count
        },
        messages: {
          unread: unreadMessages[0].count
        },
        pageViews: {
          today: todayViews[0].count,
          week: weekViews[0].count,
          month: monthViews[0].count
        },
        blog: {
          posts: publishedPosts[0].count,
          totalViews: totalPostViews[0].count
        }
      },
      charts: {
        leadsByDay,
        viewsByDay,
        topPages,
        leadSources,
        leadStatuses
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ error: 'Erro ao obter estatísticas' });
  }
});

// Get detailed analytics (admin only)
router.get('/analytics', authenticateToken, async (req, res) => {
  try {
    const { period = '30' } = req.query;
    const days = parseInt(period);

    // Device breakdown
    const [devices] = await pool.execute(`
      SELECT device_type, COUNT(*) as count 
      FROM page_views 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL ? DAY)
      GROUP BY device_type
    `, [days]);

    // Browser breakdown
    const [browsers] = await pool.execute(`
      SELECT browser, COUNT(*) as count 
      FROM page_views 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL ? DAY) AND browser IS NOT NULL
      GROUP BY browser 
      ORDER BY count DESC 
      LIMIT 5
    `, [days]);

    // Top referrers
    const [referrers] = await pool.execute(`
      SELECT referrer, COUNT(*) as count 
      FROM page_views 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL ? DAY) AND referrer IS NOT NULL AND referrer != ''
      GROUP BY referrer 
      ORDER BY count DESC 
      LIMIT 10
    `, [days]);

    // Unique sessions
    const [sessions] = await pool.execute(`
      SELECT COUNT(DISTINCT session_id) as count 
      FROM page_views 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL ? DAY)
    `, [days]);

    res.json({
      period: days,
      devices,
      browsers,
      referrers,
      uniqueSessions: sessions[0].count
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ error: 'Erro ao obter analytics' });
  }
});

export default router;
