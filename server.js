const express = require('express');
const QRCode = require('qrcode');
const { nanoid } = require('nanoid');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// QR Code Generator
app.post('/api/qr', async (req, res) => {
  try {
    const { text, size = 300, dark = '#000000', light = '#ffffff' } = req.body;
    if (!text) return res.status(400).json({ error: 'Text is required' });
    const url = await QRCode.toDataURL(text, {
      width: Math.min(size, 1000),
      color: { dark, light },
      margin: 2
    });
    res.json({ url });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Hash Generator
app.post('/api/hash', (req, res) => {
  const { text, algorithm = 'sha256' } = req.body;
  if (!text) return res.status(400).json({ error: 'Text is required' });
  const valid = ['md5', 'sha1', 'sha256', 'sha512'];
  if (!valid.includes(algorithm)) return res.status(400).json({ error: 'Invalid algorithm' });
  const hash = crypto.createHash(algorithm).update(text).digest('hex');
  res.json({ hash, algorithm });
});

// UUID Generator
app.get('/api/uuid/:count?', (req, res) => {
  const count = Math.min(parseInt(req.params.count) || 1, 100);
  const uuids = Array.from({ length: count }, () => crypto.randomUUID());
  res.json({ uuids });
});

// Nanoid Generator
app.get('/api/nanoid/:count?', (req, res) => {
  const count = Math.min(parseInt(req.params.count) || 1, 100);
  const ids = Array.from({ length: count }, () => nanoid());
  res.json({ ids });
});

// Lorem Ipsum Generator
app.get('/api/lorem/:paragraphs?', (req, res) => {
  const count = Math.min(parseInt(req.params.paragraphs) || 3, 20);
  const sentences = [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
    'Nulla facilisi morbi tempus iaculis urna id volutpat lacus.',
    'Viverra accumsan in nisl nisi scelerisque eu ultrices vitae auctor.',
    'Egestas integer eget aliquet nibh praesent tristique magna sit amet.',
    'Amet venenatis urna cursus eget nunc scelerisque viverra mauris in.',
    'Faucibus a pellentesque sit amet porttitor eget dolor morbi non.'
  ];
  const paragraphs = [];
  for (let i = 0; i < count; i++) {
    const sCount = 3 + Math.floor(Math.random() * 5);
    const shuffled = [...sentences].sort(() => Math.random() - 0.5);
    paragraphs.push(shuffled.slice(0, sCount).join(' '));
  }
  res.json({ paragraphs: paragraphs.join('\n\n') });
});

// Timestamp converter
app.post('/api/timestamp', (req, res) => {
  const { input, type } = req.body;
  if (!input) return res.status(400).json({ error: 'Input is required' });
  let date;
  if (type === 'unix') {
    const ts = parseInt(input);
    date = new Date(ts.toString().length === 10 ? ts * 1000 : ts);
  } else {
    date = new Date(input);
  }
  if (isNaN(date.getTime())) return res.status(400).json({ error: 'Invalid date' });
  res.json({
    unix: Math.floor(date.getTime() / 1000),
    unixMs: date.getTime(),
    iso: date.toISOString(),
    utc: date.toUTCString(),
    local: date.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })
  });
});

// Color converter
app.post('/api/color', (req, res) => {
  const { input } = req.body;
  if (!input) return res.status(400).json({ error: 'Input is required' });
  let r, g, b;
  const hex = input.trim();
  if (/^#?[0-9a-fA-F]{6}$/.test(hex)) {
    const h = hex.replace('#', '');
    r = parseInt(h.slice(0, 2), 16);
    g = parseInt(h.slice(2, 4), 16);
    b = parseInt(h.slice(4, 6), 16);
  } else if (/^#?[0-9a-fA-F]{3}$/.test(hex)) {
    const h = hex.replace('#', '');
    r = parseInt(h[0] + h[0], 16);
    g = parseInt(h[1] + h[1], 16);
    b = parseInt(h[2] + h[2], 16);
  } else {
    return res.status(400).json({ error: 'Invalid hex color' });
  }
  // Convert to HSL
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn: h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6; break;
      case gn: h = ((bn - rn) / d + 2) / 6; break;
      case bn: h = ((rn - gn) / d + 4) / 6; break;
    }
  }
  res.json({
    hex: `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`,
    rgb: `rgb(${r}, ${g}, ${b})`,
    hsl: `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`
  });
});

// Stats endpoint (for future analytics)
let toolUsage = {};
app.post('/api/stats', (req, res) => {
  const { tool } = req.body;
  if (tool) {
    toolUsage[tool] = (toolUsage[tool] || 0) + 1;
  }
  res.json({ ok: true });
});

app.get('/api/stats', (req, res) => {
  res.json({ usage: toolUsage, total: Object.values(toolUsage).reduce((a, b) => a + b, 0) });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🔧 DevToolBox running at http://localhost:${PORT}`);
});
