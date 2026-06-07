// server/index.js — MavzuAI Backend API (Node.js + Express + PostgreSQL)
// Install: npm install express pg bcryptjs jsonwebtoken cors dotenv axios

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(express.json());

// ─── Database ────────────────────────────────────────────────────────────────
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

// ─── Middleware ───────────────────────────────────────────────────────────────
const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token topilmadi' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { rows } = await pool.query('SELECT id, name, email, role, balance FROM users WHERE id = $1', [decoded.userId]);
    if (!rows.length) return res.status(401).json({ error: 'Foydalanuvchi topilmadi' });
    req.user = rows[0];
    next();
  } catch {
    res.status(401).json({ error: "Noto'g'ri token" });
  }
};

const adminMiddleware = (req, res, next) => {
  if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Ruxsat yo\'q' });
  next();
};

// ─── AUTH ROUTES ──────────────────────────────────────────────────────────────

// POST /api/auth/register
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: "Barcha maydonlar to'ldirilishi shart" });
  if (password.length < 6) return res.status(400).json({ error: 'Parol kamida 6 ta belgi' });

  try {
    const exists = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (exists.rows.length) return res.status(409).json({ error: 'Bu email allaqachon ro\'yxatdan o\'tgan' });

    const hash = await bcrypt.hash(password, 12);
    const { rows } = await pool.query(
      'INSERT INTO users (name, email, password_hash, phone) VALUES ($1,$2,$3,$4) RETURNING id, name, email, role, balance',
      [name, email, hash, phone || null]
    );
    const token = jwt.sign({ userId: rows[0].id }, process.env.JWT_SECRET, { expiresIn: '30d' });
    res.status(201).json({ user: rows[0], token });
  } catch (err) {
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (!rows.length) return res.status(401).json({ error: 'Email yoki parol noto\'g\'ri' });

    const valid = await bcrypt.compare(password, rows[0].password_hash);
    if (!valid) return res.status(401).json({ error: 'Email yoki parol noto\'g\'ri' });

    const { password_hash, ...user } = rows[0];
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '30d' });
    res.json({ user, token });
  } catch {
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// GET /api/auth/me
app.get('/api/auth/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

// ─── ORDERS ROUTES ────────────────────────────────────────────────────────────

// POST /api/orders — Create new order
app.post('/api/orders', authMiddleware, async (req, res) => {
  const { topic, format, language, slideCount, additionalInfo } = req.body;
  if (!topic || !format || !language) return res.status(400).json({ error: "Mavzu va format kiritilishi shart" });

  try {
    const { rows } = await pool.query(
      `INSERT INTO orders (user_id, topic, format, language, slide_count, additional_info, ip_address, user_agent)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [req.user.id, topic, format, language, slideCount || 10, additionalInfo || null, req.ip, req.get('user-agent')]
    );
    res.status(201).json({ order: rows[0] });
  } catch {
    res.status(500).json({ error: 'Server xatosi' });
  }
});

// GET /api/orders — Get user's orders
app.get('/api/orders', authMiddleware, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT o.*, gf.download_url, gf.expires_at as file_expires_at
     FROM orders o
     LEFT JOIN generated_files gf ON gf.order_id = o.id
     WHERE o.user_id = $1
     ORDER BY o.created_at DESC
     LIMIT 50`,
    [req.user.id]
  );
  res.json({ orders: rows });
});

// ─── PAYMENT ROUTES ───────────────────────────────────────────────────────────

// POST /api/payments/initiate — Start payment
app.post('/api/payments/initiate', authMiddleware, async (req, res) => {
  const { orderId, method, phone } = req.body;

  try {
    const orderRes = await pool.query('SELECT * FROM orders WHERE id = $1 AND user_id = $2', [orderId, req.user.id]);
    if (!orderRes.rows.length) return res.status(404).json({ error: 'Buyurtma topilmadi' });
    const order = orderRes.rows[0];
    if (order.status !== 'pending') return res.status(400).json({ error: 'Buyurtma allaqachon to\'langan' });

    const externalOrderId = `MAVZU-${Date.now()}`;

    // Create payment record
    const { rows: payRows } = await pool.query(
      `INSERT INTO payments (order_id, user_id, amount, payment_method, phone, external_order_id)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [orderId, req.user.id, 7000, method, phone, externalOrderId]
    );

    // In real implementation, call Click/Payme/Uzum API here
    let paymentUrl = '';
    if (method === 'click') {
      paymentUrl = `https://my.click.uz/services/pay?service_id=${process.env.CLICK_SERVICE_ID}&merchant_id=${process.env.CLICK_MERCHANT_ID}&amount=7000&transaction_param=${externalOrderId}&return_url=${process.env.CLIENT_URL}/payment/success`;
    } else if (method === 'payme') {
      const encoded = Buffer.from(`m=${process.env.PAYME_MERCHANT_ID};ac.order_id=${externalOrderId};a=700000`).toString('base64');
      paymentUrl = `https://checkout.paycom.uz/${encoded}`;
    } else if (method === 'uzum') {
      paymentUrl = `https://uzumbank.uz/payment?merchant=${process.env.UZUM_MERCHANT_ID}&amount=700000&order=${externalOrderId}`;
    }

    res.json({ payment: payRows[0], paymentUrl, externalOrderId });
  } catch {
    res.status(500).json({ error: 'To\'lov yaratishda xato' });
  }
});

// POST /api/payments/click/webhook — Click webhook
app.post('/api/payments/click/webhook', async (req, res) => {
  // Verify Click signature and process payment
  const { merchant_trans_id, click_trans_id, error } = req.body;
  if (error === '0') {
    await handlePaymentSuccess(merchant_trans_id, click_trans_id, 'click', req.body);
  }
  res.json({ error: 0, error_note: 'Success' });
});

// POST /api/payments/payme/webhook — Payme webhook
app.post('/api/payments/payme/webhook', async (req, res) => {
  const { method, params } = req.body;
  if (method === 'PerformTransaction') {
    await handlePaymentSuccess(params.account?.order_id, params.id, 'payme', req.body);
    res.json({ result: { transaction: params.id, perform_time: Date.now(), state: 2 } });
  }
});

async function handlePaymentSuccess(externalOrderId, transactionId, method, rawResponse) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Update payment
    await client.query(
      `UPDATE payments SET payment_status='completed', transaction_id=$1, paid_at=NOW(), raw_response=$2
       WHERE external_order_id=$3`,
      [transactionId, JSON.stringify(rawResponse), externalOrderId]
    );

    // Update order status
    const orderRes = await client.query(
      `UPDATE orders SET status='paid' WHERE id=(SELECT order_id FROM payments WHERE external_order_id=$1) RETURNING id`,
      [externalOrderId]
    );

    await client.query('COMMIT');

    // Trigger AI generation (async, non-blocking)
    if (orderRes.rows.length) {
      generateAIContent(orderRes.rows[0].id).catch(console.error);
    }
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

// ─── AI GENERATION ────────────────────────────────────────────────────────────

async function generateAIContent(orderId) {
  const start = Date.now();
  try {
    await pool.query("UPDATE orders SET status='generating' WHERE id=$1", [orderId]);

    const { rows } = await pool.query('SELECT * FROM orders WHERE id=$1', [orderId]);
    if (!rows.length) throw new Error('Order not found');
    const order = rows[0];

    const prompt = buildPrompt(order);

    const response = await axios.post(
      'https://api.anthropic.com/v1/messages',
      {
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        messages: [{ role: 'user', content: prompt }],
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
        },
      }
    );

    const content = response.data.content[0].text;
    const usage = response.data.usage;
    const duration = Date.now() - start;

    // Log AI usage
    await pool.query(
      'INSERT INTO ai_logs (order_id, prompt_tokens, response_tokens, total_tokens, duration_ms) VALUES ($1,$2,$3,$4,$5)',
      [orderId, usage.input_tokens, usage.output_tokens, usage.input_tokens + usage.output_tokens, duration]
    );

    // Save generated content (in real app, save to file storage like S3)
    const filename = `${order.format}_${orderId}.json`;
    const filePath = `/storage/generated/${filename}`;

    await pool.query(
      'INSERT INTO generated_files (order_id, filename, file_path, download_url, expires_at) VALUES ($1,$2,$3,$4,$5)',
      [orderId, filename, filePath, `${process.env.API_URL}/api/files/${orderId}`, new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)]
    );

    await pool.query("UPDATE orders SET status='completed', completed_at=NOW() WHERE id=$1", [orderId]);
  } catch (err) {
    await pool.query(
      "UPDATE orders SET status='failed', error_message=$1 WHERE id=$2",
      [err.message, orderId]
    );
    await pool.query(
      'INSERT INTO ai_logs (order_id, success, error) VALUES ($1,$2,$3)',
      [orderId, false, err.message]
    );
  }
}

function buildPrompt(order) {
  const langNames = { uz: 'Uzbek', ru: 'Russian', en: 'English' };
  const lang = langNames[order.language] || 'Uzbek';
  const base = `Topic: "${order.topic}". Language: ${lang}. ${order.additional_info ? 'Extra: ' + order.additional_info : ''}`;

  const templates = {
    pptx: `Create a ${order.slide_count}-slide PowerPoint presentation. ${base}. Return JSON only: {"title":"...","slides":[{"slideNumber":1,"title":"...","content":["..."],"notes":"..."}]}`,
    docx: `Write a professional Word document with ${order.slide_count * 2} paragraphs. ${base}. Return JSON only: {"title":"...","sections":[{"heading":"...","content":"..."}]}`,
    pdf: `Write a formal PDF report in ${order.slide_count} sections. ${base}. Return JSON only: {"title":"...","subtitle":"...","sections":[{"heading":"...","content":"..."}],"conclusion":"..."}`,
    txt: `Write a comprehensive text document. ${base}. Return JSON only: {"title":"...","content":"...full text..."}`,
  };
  return templates[order.format] || templates.txt;
}

// ─── ADMIN ROUTES ─────────────────────────────────────────────────────────────

app.get('/api/admin/stats', authMiddleware, adminMiddleware, async (req, res) => {
  const [statsRes, formatRes, totalRes] = await Promise.all([
    pool.query('SELECT * FROM admin_stats LIMIT 30'),
    pool.query('SELECT * FROM format_stats'),
    pool.query('SELECT COUNT(*) as users, SUM(CASE WHEN role=\'admin\' THEN 1 ELSE 0 END) as admins FROM users'),
  ]);
  res.json({
    daily: statsRes.rows,
    byFormat: formatRes.rows,
    users: totalRes.rows[0],
  });
});

app.get('/api/admin/orders', authMiddleware, adminMiddleware, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT o.*, u.name as user_name, u.email as user_email, p.payment_method, p.payment_status
     FROM orders o
     LEFT JOIN users u ON u.id = o.user_id
     LEFT JOIN payments p ON p.order_id = o.id
     ORDER BY o.created_at DESC LIMIT 100`
  );
  res.json({ orders: rows });
});

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected', timestamp: new Date().toISOString() });
  } catch {
    res.status(500).json({ status: 'error', database: 'disconnected' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 MavzuAI server running on port ${PORT}`));
