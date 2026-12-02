const fs = require('fs');
const path = require('path');
const { Router } = require('express');
const { PortfolioService } = require('../services/PortfolioService');
const { authMiddleware } = require('../../auth.server/middleware/AuthMiddleware');

const router = Router();
const portfolioService = new PortfolioService();

const ALLOWED_IMAGE_MIME = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
};

router.get('/', async (req, res) => {
  try {
    const response = await portfolioService.getPortfolioData();
    res.status(response.statusCode || 200).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: ['Failed to fetch portfolio data'],
      errors: [error.message],
    });
  }
});

router.put('/', authMiddleware, async (req, res) => {
  try {
    const response = await portfolioService.updatePortfolioData(req.body);
    res.status(response.statusCode || 200).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: ['Failed to update portfolio data'],
      errors: [error.message],
    });
  }
});

router.post('/messages', async (req, res) => {
  try {
    const response = await portfolioService.saveMessage(req.body);
    res.status(response.statusCode || 201).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: ['Failed to save message'],
      errors: [error.message],
    });
  }
});

router.get('/messages', authMiddleware, async (req, res) => {
  try {
    const response = await portfolioService.getMessages();
    res.status(response.statusCode || 200).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: ['Failed to fetch messages'],
      errors: [error.message],
    });
  }
});

router.post('/analytics/hire', async (req, res) => {
  try {
    const response = await portfolioService.incrementHireMeClicks();
    res.status(response.statusCode || 200).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: ['Failed to increment hire me clicks'],
      errors: [error.message],
    });
  }
});

router.post('/analytics/project', async (req, res) => {
  try {
    const response = await portfolioService.incrementProjectClicks();
    res.status(response.statusCode || 200).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: ['Failed to increment project clicks'],
      errors: [error.message],
    });
  }
});

router.put('/messages/:id/read', authMiddleware, async (req, res) => {
  try {
    const response = await portfolioService.markMessageAsRead(req.params.id);
    res.status(response.statusCode || 200).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: ['Failed to mark message as read'],
      errors: [error.message],
    });
  }
});

router.post('/analytics/view', async (req, res) => {
  try {
    const response = await portfolioService.incrementViews();
    res.status(response.statusCode || 200).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: ['Failed to increment page view counter'],
      errors: [error.message],
    });
  }
});

router.post('/upload-image', authMiddleware, async (req, res) => {
  try {
    const { filename, dataUrl } = req.body || {};
    if (!dataUrl || typeof dataUrl !== 'string') {
      return res.status(400).json({ success: false, messages: ['Image dataUrl is required'], errors: [] });
    }
    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
    if (!match || !ALLOWED_IMAGE_MIME[match[1]]) {
      return res.status(400).json({ success: false, messages: ['Unsupported image format'], errors: [] });
    }
    const ext = ALLOWED_IMAGE_MIME[match[1]];
    const baseName = path.basename(String(filename || 'project'), path.extname(String(filename || '')))
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 40) || 'project';
    const finalName = `${baseName}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.${ext}`;
    const buffer = Buffer.from(match[2], 'base64');

    const publicDir = path.join(process.cwd(), 'public', 'images', 'projects');
    fs.mkdirSync(publicDir, { recursive: true });
    fs.writeFileSync(path.join(publicDir, finalName), buffer);

    const distDir = path.join(process.cwd(), 'dist', 'images', 'projects');
    if (fs.existsSync(path.join(process.cwd(), 'dist'))) {
      fs.mkdirSync(distDir, { recursive: true });
      fs.writeFileSync(path.join(distDir, finalName), buffer);
    }

    res.status(201).json({
      success: true,
      data: { url: `/images/projects/${finalName}` },
      messages: ['Image uploaded successfully'],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: ['Failed to upload image'],
      errors: [error.message],
    });
  }
});

const portfolioRouter = router;

module.exports = { portfolioRouter, router };
