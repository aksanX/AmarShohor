const jwt = require('jsonwebtoken');

// Use this on any route that requires the user to be logged in.
// Example: router.post('/reports', requireAuth, async (req, res) => {...})
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization; // expects "Bearer <token>"

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // now available in every route as req.user.id, req.user.role
    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
}

// Use after requireAuth on routes only volunteers should hit (accepting a task, etc).
// Works for both a registered VOLUNTEER and a CITIZEN who opted in via /become-volunteer.
function requireVolunteer(req, res, next) {
  if (!req.user || !req.user.isVolunteer) {
    return res.status(403).json({ success: false, error: 'Volunteer access required' });
  }
  next();
}

module.exports = { requireAuth, requireVolunteer };
