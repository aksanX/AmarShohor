require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const reportRoutes = require('./routes/reports');
// Person A, B, C: add your own route files here as you build them, e.g.:
// const commentRoutes = require('./routes/comments');
// const taskRoutes = require('./routes/tasks');

const app = express();

app.use(cors());          // allows React (localhost:5173) to call this server (localhost:5000)
app.use(express.json());  // lets Express read JSON bodies sent from React

// Every route file is "mounted" under a prefix.
// So a route defined as router.post('/register', ...) inside auth.js
// becomes reachable at POST http://localhost:5000/api/auth/register
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);

// Simple health check - visit http://localhost:5000/ to confirm server is alive
app.get('/', (req, res) => {
  res.json({ success: true, message: 'AmarShohor backend is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
