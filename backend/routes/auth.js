const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../prismaClient');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Shape returned to the client - never leak passwordHash
function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isVolunteer: user.isVolunteer,
    reputation: user.reputation,
  };
}

function signToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role, isVolunteer: user.isVolunteer },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// POST /api/auth/register
// body: { name, email, password, role: 'CITIZEN' | 'VOLUNTEER' }
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    if (role !== 'CITIZEN' && role !== 'VOLUNTEER') {
      return res.status(400).json({ success: false, error: 'Role must be CITIZEN or VOLUNTEER' });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ success: false, error: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    // Registering directly as VOLUNTEER unlocks volunteer capability immediately.
    // Registering as CITIZEN can still opt in to volunteering later (see /become-volunteer).
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role,
        isVolunteer: role === 'VOLUNTEER',
      },
    });

    const token = signToken(user);

    res.json({
      success: true,
      data: { token, user: toPublicUser(user) },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Something went wrong during registration' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ success: false, error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: 'Invalid email or password' });
    }

    const token = signToken(user);

    res.json({
      success: true,
      data: { token, user: toPublicUser(user) },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Something went wrong during login' });
  }
});

// GET /api/auth/me
// Returns the current logged-in user, straight from the DB (so role/isVolunteer are fresh).
router.get('/me', requireAuth, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({ success: true, data: { user: toPublicUser(user) } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Could not fetch current user' });
  }
});

// POST /api/auth/become-volunteer
// A CITIZEN opts in to also being a volunteer. Keeps role=CITIZEN (so their citizen
// dashboard stays put) but flips isVolunteer on, unlocking the volunteer segment/tasks.
// Re-issues the token since isVolunteer is baked into it.
router.post('/become-volunteer', requireAuth, async (req, res) => {
  try {
    const user = await prisma.user.update({
      where: { id: req.user.id },
      data: { isVolunteer: true },
    });

    const token = signToken(user);

    res.json({
      success: true,
      data: { token, user: toPublicUser(user) },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Could not update volunteer status' });
  }
});

module.exports = router;
