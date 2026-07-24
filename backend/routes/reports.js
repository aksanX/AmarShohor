const express = require('express');
const prisma = require('../prismaClient');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Priority -> validation threshold, straight from the spec
const THRESHOLDS = { CRITICAL: 3, HIGH: 5, MEDIUM: 7, LOW: 10 };

// POST /api/reports  (Person B builds this out fully - this is a working starting point)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, description, category, imageUrl, latitude, longitude, priority } = req.body;

    if (!title || !description || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const report = await prisma.report.create({
      data: {
        title,
        description,
        category,
        imageUrl,
        latitude,
        longitude,
        priority: priority || 'MEDIUM',
        reporterId: req.user.id,
      },
    });

    res.json({ success: true, data: report });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Could not create report' });
  }
});

// GET /api/reports  (Person C builds the feed UI around this)
router.get('/', async (req, res) => {
  try {
    const reports = await prisma.report.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        reporter: { select: { id: true, name: true } },
        votes: true,
        scamReports: true,
        comments: true,
      },
    });

    res.json({ success: true, data: reports });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Could not fetch reports' });
  }
});

// POST /api/reports/:id/upvote  (Person A wires this into the validation engine)
router.post('/:id/upvote', requireAuth, async (req, res) => {
  try {
    const reportId = req.params.id;

    await prisma.vote.create({
      data: { userId: req.user.id, reportId },
    });

    const report = await prisma.report.findUnique({
      where: { id: reportId },
      include: { votes: true },
    });

    // Validation engine: if upvotes reach the threshold for this priority, auto-validate
    const threshold = THRESHOLDS[report.priority];
    if (report.votes.length >= threshold && report.status === 'PENDING') {
      await prisma.report.update({
        where: { id: reportId },
        data: { status: 'VALIDATED' },
      });
    }

    const updated = await prisma.report.findUnique({
      where: { id: reportId },
      include: { votes: true },
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    if (err.code === 'P2002') {
      return res.status(400).json({ success: false, error: 'You already upvoted this report' });
    }
    console.error(err);
    res.status(500).json({ success: false, error: 'Could not upvote report' });
  }
});

module.exports = router;
